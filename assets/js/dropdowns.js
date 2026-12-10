// Dropdown layer: turns button groups into <select> lists and every card/section into a collapsible dropdown.
// Loads last. Selects simply click the matching hidden button, so all existing logic keeps working.
(function () {
    const $ = id => document.getElementById(id);
    const mk = (tag, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; return e; };

    // 1. Button groups -> select lists
    function toSelect(boxId, label, placeholder) {
        const box = $(boxId), btns = [...box.querySelectorAll(".opt")], s = mk("select", "dd-sel");
        s.setAttribute("aria-label", label);
        if (placeholder) s.add(new Option(placeholder, ""));
        btns.forEach(b => s.add(new Option(b.textContent.trim(), b.dataset.v)));
        const cur = btns.find(b => b.getAttribute("aria-checked") === "true");
        s.value = cur ? cur.dataset.v : "";
        s.onchange = () => { const b = btns.find(x => x.dataset.v === s.value); if (b) b.click(); };
        box.hidden = true;
        box.after(s);
    }
    toSelect("animals", "Animal", "Choose an animal...");
    toSelect("exposures", "Type of exposure");
    toSelect("grp", "Animal group");

    // 2. Risk drivers: one dropdown list (with checkboxes) per sector
    const drv = $("drv");
    [...drv.querySelectorAll("h3.grp")].forEach(h => {
        const pills = h.nextElementSibling, d = mk("details", "ddm"), sm = mk("summary"), panel = mk("div", "ddm-panel");
        sm.innerHTML = '<span class="ddm-t">' + h.textContent + '</span><span class="cnt">Select conditions</span>';
        [...pills.querySelectorAll(".opt")].forEach(b => {
            const lab = mk("label"), cb = mk("input");
            cb.type = "checkbox";
            cb.checked = b.getAttribute("aria-checked") === "true";
            cb.onchange = () => b.click();
            lab.append(cb, document.createTextNode(" " + b.textContent.trim()));
            panel.appendChild(lab);
        });
        d.append(sm, panel);
        h.remove();
        pills.hidden = true;
        drv.append(d, pills);
    });
    const count = () => drv.querySelectorAll("details.ddm").forEach(d => {
        const n = d.querySelectorAll("input:checked").length;
        d.querySelector(".cnt").textContent = n ? n + " selected" : "Select conditions";
    });
    drv.addEventListener("change", count);
    $("clr").addEventListener("click", () => {
        drv.querySelectorAll("input").forEach(i => i.checked = false);
        count();
    });

    // 3. Collapsible cards, tips and blocks
    function wrapCard(a) {
        if (a.dataset.dd) return;
        a.dataset.dd = 1;
        const kids = [...a.children], head = [kids[0]];
        for (let i = 1; i < kids.length && kids[i].matches(".badge,.chips,.pathogen,.bar"); i++) head.push(kids[i]);
        const d = mk("details", "dd"), sm = mk("summary"), body = mk("div", "ddb");
        head.forEach(h => sm.appendChild(h));
        kids.filter(k => !head.includes(k)).forEach(k => body.appendChild(k));
        body.querySelectorAll(".pd>div").forEach(b => {
            const h = b.querySelector("h4"), x = mk("details", "dd2" + (b.classList.contains("full") ? " full" : ""));
            x.open = true;
            const s2 = mk("summary");
            s2.appendChild(h);
            x.appendChild(s2);
            while (b.firstChild) x.appendChild(b.firstChild);
            b.replaceWith(x);
        });
        d.append(sm, body);
        a.appendChild(d);
    }

    function wrapTip(t) {
        if (t.dataset.dd) return;
        t.dataset.dd = 1;
        const title = t.querySelector("b, h2"), d = mk("details", "dd"), sm = mk("summary"), body = mk("div", "ddb");
        d.open = true;
        sm.appendChild(title);
        while (t.firstChild) body.appendChild(t.firstChild);
        d.append(sm, body);
        t.appendChild(d);
    }

    const scan = () => {
        document.querySelectorAll("article.card").forEach(wrapCard);
        document.querySelectorAll(".tip, .always").forEach(wrapTip);
    };

    // 4. Expand / collapse all on every list, and keep new results wrapped
    ["results", "az", "pred", "paths", "prot"].forEach(id => {
        const c = $(id), bar = mk("div", "ddtools");
        bar.innerHTML = '<button type="button">Expand all</button><button type="button">Collapse all</button>';
        const set = v => c.querySelectorAll("details.dd").forEach(d => d.open = v);
        bar.children[0].onclick = () => set(true);
        bar.children[1].onclick = () => set(false);
        c.before(bar);
        new MutationObserver(scan).observe(c, { childList: true });
    });
    ["tips", "psum"].forEach(id => new MutationObserver(scan).observe($(id), { childList: true }));
    scan();
})();
