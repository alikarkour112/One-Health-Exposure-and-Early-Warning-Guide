
(function () {

    /* =========================================
       1. HELPER FUNCTIONS AND INITIAL VARIABLES
    ========================================= */

    const $ = id => document.getElementById(id);

    const ORDER = {
        emergency: 0,
        soon: 1,
        watch: 2
    };

    let animal = null;
    let exposure = "all";
    let shown = [];


    /* =========================================
       2. LABEL HELPER
    ========================================= */

    const L = (t, v) =>
        v
            ? '<p class="lbl">' + t + '</p><p>' + v + '</p>'
            : '';


    /* =========================================
       3. DISEASE CARD GENERATOR
    ========================================= */

    function card(d, extra) {

        return '<article class="card res ' + d.u + '">' +

            '<h3>' + d.n + '</h3>' +

            '<span class="badge">' + URG[d.u] + '</span>' +

            '<div class="pathogen">Cause: ' + d.p + '</div>' +

            (extra || '') +

            L('How it spreads', d.spread) +

            L('Time from exposure to symptoms', d.inc) +

            L('What can happen to you', d.fx) +

            '<p class="lbl">What to do now</p>' +

            '<ul>' +
                d.do.map(x => '<li>' + x + '</li>').join('') +
            '</ul>' +

            '<details>' +

                '<summary>Signs in animals, diagnosis, treatment, prevention</summary>' +

                L('Signs in animals', d.as) +

                L('How it is diagnosed', d.dx) +

                L('Treatment (decided by a doctor)', d.tx) +

                L('Prevention', d.pv) +

                L('Higher risk', d.rk) +

            '</details>' +

        '</article>';
    }


    /* =========================================
       4. ANIMAL AND EXPOSURE SELECTION
    ========================================= */

    function pick(box, items, set) {

        box.innerHTML = items.map(i =>
            '<button type="button" class="opt" role="radio" aria-checked="false" data-v="' +
            i[0] + '">' +
            i[1] +
            '</button>'
        ).join('');

        box.addEventListener('click', e => {

            const b = e.target.closest('.opt');

            if (!b) return;

            box.querySelectorAll('.opt').forEach(x =>
                x.setAttribute('aria-checked', x === b)
            );

            set(b.dataset.v);

            render();

        });
    }


    /* =========================================
       5. EXPOSURE RESULTS RENDERING
    ========================================= */

    function render() {

        const out = $('results');
        const cnt = $('count');


        /* No animal selected */

        if (!animal) {

            out.innerHTML =
                '<p class="empty">Choose an animal to see results.</p>';

            cnt.textContent = '';

            $('tips').innerHTML = '';

            $('copy').hidden = true;

            return;
        }


        /* Animal information and safety tips */

        const A = ANIMALS.find(a => a.id === animal);

        $('tips').innerHTML =
            '<div class="tip">' +

                '<b>Staying safe around ' +
                A.n.toLowerCase() +
                's</b>' +

                '<ul>' +

                    (TIPS[animal] || []).map(t =>
                        '<li>' + t + '</li>'
                    ).join('') +

                '</ul>' +

            '</div>';


        /* Filter infections according to exposure */

        const list = A.d

            .filter(x =>
                exposure === 'all' || x[1].includes(exposure)
            )

            .map(x => DIS[x[0]])

            .sort((a, b) => ORDER[a.u] - ORDER[b.u]);


        shown = list;


        /* Copy summary visibility */

        $('copy').hidden = !list.length;

        $('cpm').textContent = '';


        /* No matching infections */

        if (!list.length) {

            cnt.textContent = '';

            const ex = EXPOSURES

                .filter(e =>
                    e[0] !== 'all' &&
                    A.d.some(x => x[1].includes(e[0]))
                )

                .map(e => e[1]);


            out.innerHTML =

                '<p class="empty">' +

                'No infection in this guide is linked to ' +
                A.n.toLowerCase() +
                ' with this exposure. That does not mean there is no risk: ' +

                'wash with soap and water, cover any wound, and see a doctor ' +
                'if you get a fever, a wound infection or other symptoms. ' +

                'Exposures with listed infections for this animal: ' +

                ex.join('; ') +

                '. Choose "Not sure / show all" to see everything linked to it.' +

                '</p>';

            return;
        }


        /* Matching infection count */

        cnt.textContent =

            list.length +

            (list.length === 1
                ? ' possible infection'
                : ' possible infections') +

            ' linked to ' +

            A.n.toLowerCase() +

            (exposure === 'all'
                ? ''
                : ' with this exposure') +

            '. Most exposures do not cause infection, and this is not a diagnosis.';


        /* Display disease cards */

        out.innerHTML = list.map(d => card(d)).join('');

    }


    /* =========================================
       6. DISEASES A TO Z
    ========================================= */

    function az() {

        const q = $('q').value.toLowerCase();

        const u = $('u').value;


        /* Search and filter diseases */

        const list = Object.keys(DIS)

            .map(k => [k, DIS[k]])

            .filter(x =>

                (!u || x[1].u === u) &&

                (x[1].n + ' ' + x[1].p + ' ' + x[1].fx)
                    .toLowerCase()
                    .includes(q)

            )

            .sort((a, b) =>
                a[1].n.localeCompare(b[1].n)
            );


        /* Update disease count */

        $('azc').textContent =

            list.length +
            ' of ' +
            Object.keys(DIS).length +
            ' diseases shown';


        /* Display matching diseases */

        $('az').innerHTML =

            list.length

                ? list.map(x =>

                    card(

                        x[1],

                        '<div class="pathogen">Linked animals: ' +

                        ANIMALS

                            .filter(a =>
                                a.d.some(y => y[0] === x[0])
                            )

                            .map(a => a.n)

                            .join(', ') +

                        '</div>'

                    )

                ).join('')

                : '<p class="empty">No diseases match. Clear the search or change the filter.</p>';

    }


    /* =========================================
       7. TAB NAVIGATION
    ========================================= */

    function tab(which) {

        $('v-animal').hidden = which !== 'animal';

        $('v-az').hidden = which !== 'az';


        $('t-animal').setAttribute(
            'aria-selected',
            which === 'animal'
        );

        $('t-az').setAttribute(
            'aria-selected',
            which === 'az'
        );


        if (which === 'az') az();

    }


    /* =========================================
       8. INITIALIZE ANIMAL AND EXPOSURE BUTTONS
    ========================================= */

    pick(
        $('animals'),
        ANIMALS.map(a => [a.id, a.n]),
        v => animal = v
    );

    pick(
        $('exposures'),
        EXPOSURES,
        v => exposure = v
    );


    /* Set default exposure selection */

    $('exposures')
        .querySelector('.opt')
        .setAttribute('aria-checked', 'true');


    /* =========================================
       9. EVENT LISTENERS
    ========================================= */

    $('t-animal').onclick = () => tab('animal');

    $('t-az').onclick = () => tab('az');

    $('q').oninput = az;

    $('u').onchange = az;


    /* =========================================
       10. COPY DOCTOR SUMMARY
    ========================================= */

    $('copy').onclick = function () {

        const A = ANIMALS.find(a => a.id === animal);

        const E = EXPOSURES.find(e => e[0] === exposure)[1];


        /* Prepare summary text */

        const txt =

            'Animal exposure summary\n' +

            'Animal: ' + A.n + '\n' +

            'Exposure: ' + E + '\n' +

            'Date and time of exposure: ______\n' +

            'Wounds washed for 15 minutes: yes / no\n' +

            'Infections to ask about: ' +

            shown.map(d => d.n).join('; ') +

            '\nVaccines (rabies, tetanus): ______';


        /* Copy summary to clipboard */

        (
            navigator.clipboard
                ? navigator.clipboard.writeText(txt)
                : Promise.reject()

        )

            .then(() =>
                $('cpm').textContent = 'Copied.'
            )

            .catch(() =>
                prompt('Copy this summary:', txt)
            );

    };


})();
