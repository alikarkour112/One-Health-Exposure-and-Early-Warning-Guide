
(function () {
    const $ = id => document.getElementById(id),
        SEC = {
            env: "Environment",
            animal: "Animals",
            human: "People"
        },
        W = {},
        S = {},
        LB = {};

    DRV.forEach(d => {
        W[d[0]] = d[3];
        S[d[0]] = d[2];
        LB[d[0]] = d[1];
    });

    const L = (t, v) => v ? '<p class="lbl">' + t + '</p><p>' + v + '</p>' : '';

    const sel = new Set();
    let sp = "",
        grp = "general";

    // Tabs: show one view, hide the rest
    const views = ["v-animal", "v-az", "v-pred", "v-path", "v-prot"],
        tabs = ["t-animal", "t-az", "t-pred", "t-path", "t-prot"];

    tabs.forEach((t, i) => $(t).addEventListener("click", () => views.forEach((v, j) => {
        $(v).hidden = i !== j;
        $(tabs[j]).setAttribute("aria-selected", i === j);
    })));

    // Predictor controls
    $("drv").innerHTML = Object.keys(SEC).map(s =>
        '<h3 class="grp">' + SEC[s] + '</h3><div class="pills">' +
        DRV.filter(d => d[2] === s).map(d =>
            '<button type="button" class="opt" role="checkbox" aria-checked="false" data-v="' + d[0] + '">' + d[1] + '</button>'
        ).join("") +
        '</div>'
    ).join("");

    $("drv").addEventListener("click", e => {
        const b = e.target.closest(".opt");
        if (!b) return;

        const v = b.dataset.v;
        sel.has(v) ? sel.delete(v) : sel.add(v);
        b.setAttribute("aria-checked", sel.has(v));
        predict();
    });

    $("sp").innerHTML = '<option value="">Any animal</option>' +
        ANIMALS.map(a => '<option value="' + a.id + '">' + a.n + '</option>').join("");

    $("sp").onchange = e => {
        sp = e.target.value;
        predict();
    };

    $("clr").onclick = () => {
        sel.clear();
        $("drv").querySelectorAll(".opt").forEach(b => b.setAttribute("aria-checked", "false"));
        predict();
    };

    function lvl(p) {
        return p >= 75 ? "Very high" : p >= 50 ? "High" : p >= 25 ? "Moderate" : "Low";
    }

    function predict() {
        const out = $("pred"),
            sm = $("psum");

        if (!sel.size) {
            sm.innerHTML = "";
            out.innerHTML = '<p class="empty">Tick the conditions you see around you. The guide ranks infections whose known risk drivers match.</p>';
            return;
        }

        const A = sp && ANIMALS.find(a => a.id === sp);

        const sc = Object.keys(DR)
            .filter(k => DIS[k] && (!A || A.d.some(y => y[0] === k)))
            .map(k => {
                const t = DR[k].reduce((s, d) => s + W[d], 0),
                    m = DR[k].filter(d => sel.has(d));

                return {
                    k,
                    m,
                    p: Math.round(100 * m.reduce((s, d) => s + W[d], 0) / t)
                };
            })
            .filter(x => x.m.length)
            .sort((a, b) => b.p - a.p);

        const secs = new Set([...sel].map(d => S[d]));

        sm.innerHTML = '<div class="tip"><b>' + sel.size + ' driver' + (sel.size > 1 ? 's' : '') + ' active across ' + secs.size + ' of 3 sectors.</b> ' +
            (secs.size === 3 ? 'Drivers in people, animals and environment are all present. This convergence is when spillover is most likely, so act early: ' : '') +
            'Tighten biosecurity, check animals daily, ask your vet which vaccines are due, and report unusual animal illness or deaths to the veterinary authority. This is a screening heuristic, not a forecast.</div>';

        out.innerHTML = sc.length ? sc.map(x => {
            const d = DIS[x.k];

            return '<article class="card res ' + d.u + '"><h3>' + d.n + '</h3><div class="pathogen">Match: ' + x.p + '% (' + lvl(x.p) + ') · Cause: ' + d.p + '</div><div class="bar"><i style="width:' + x.p + '%"></i></div>' +
                L("Active drivers", x.m.map(m => LB[m]).join("; ")) +
                L("How it spreads", d.spread) +
                L("Watch for in animals", d.as) +
                L("Protect without antibiotics", d.pv) +
                '<p class="note">Seen in animals? Call the vet. ' + d.do[0] + '</p></article>';
        }).join("") : '<p class="empty">No infection in this guide matches those drivers for that animal. Try another animal or more drivers.</p>';
    }

    // Pathways
    $("paths").innerHTML = PATHS.map(p =>
        '<article class="card"><h3>' + p.n + '</h3><div class="pathogen">' + p.chain + '</div>' +
        L("Environmental drivers", p.env) +
        L("Early warning signals", p.sig) +
        L("How to break the chain", p.brk) +
        '</article>'
    ).join("");

    // Protection
    $("grp").innerHTML = Object.keys(STRATS).map(k =>
        '<button type="button" class="opt" role="radio" aria-checked="' + (k === grp) + '" data-v="' + k + '">' + STRATS[k].n + '</button>'
    ).join("");

    $("grp").addEventListener("click", e => {
        const b = e.target.closest(".opt");
        if (!b) return;

        grp = b.dataset.v;
        $("grp").querySelectorAll(".opt").forEach(x => x.setAttribute("aria-checked", x === b));
        prot();
    });

    function blk(t, v, c) {
        return '<div class="' + (c || '') + '"><h4>' + t + '</h4>' + v + '</div>';
    }

    function prot() {
        $("prot").innerHTML = '<p class="muted">' + STRATS[grp].s.length + ' protection measures for: ' + STRATS[grp].n + '</p>' +
            STRATS[grp].s.map(function (s) {
                const d = s[3];

                return '<article class="card pm"><h3>' + s[0] + '</h3><div class="chips"><span class="badge" style="background:var(--acbg);color:var(--ac)">Evidence: ' + s[2] + '</span>' +
                    (d ? '<span class="chip">Effort: ' + d.effort + '</span><span class="chip">Vet role: ' + d.vet + '</span>' : '') +
                    '</div><p>' + s[1] + '</p>' +
                    (d ?
                        '<div class="pd">' +
                        blk('Why it works', '<p>' + d.why + '</p>', 'full') +
                        blk('How to do it', '<ol>' + d.how.map(x => '<li>' + x + '</li>').join('') + '</ol>', 'full') +
                        blk('When and how often', '<p>' + d.when + '</p>') +
                        blk('Helps prevent', '<p>' + d.prev + '</p>') +
                        blk('Common mistakes', '<ul>' + d.mis.map(x => '<li>' + x + '</li>').join('') + '</ul>') +
                        blk('How to tell it is working', '<p>' + d.mon + '</p>') +
                        '</div>' : '') +
                    '</article>';
            }).join("");
    }

    prot();
    predict();

    $("stats").innerHTML = [
        [Object.keys(DIS).length, "Zoonotic diseases"],
        [ANIMALS.length, "Animal groups"],
        [DRV.length, "Risk drivers"],
        [PATHS.length, "Transmission pathways"],
        [Object.keys(STRATS).length, "Protection groups"]
    ].map(x => '<div class="stat"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>').join("");
})();
