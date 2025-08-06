$(function() {
    /**
     * Шаг изменения показателей настроек
     */
    let stepsize = 10;

    /**
     * Задержка смены цвета (по умолчанию)
     */
    let delay = 1000;

    let LEFT = 'L';
    let RIGHT = 'R';
    let BOTH = 'B';

    let alphabet = [
        'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 
        'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 
        'U', 'V', 'W', 'X', 'Y', 'Z'
    ];

    let continium;
    let letterIndex = alphabet.length;

    let step_control = $('.step-control');
    let step_button_minus = step_control.find('.button-minus');
    let step_button_plus = step_control.find('.button-plus');
    let step_field = step_control.find('.step-field');

    step_button_minus.bind('click', function() {
        if (step_field.val() > stepsize) {
            step_field.val(step_field.val() - stepsize);
        } else {
            step_field.val(1)
        }

        setDelay();
    });

    step_button_plus.bind('click', function() {
        step_field.val(parseInt(step_field.val()) + stepsize);

        setDelay();
    });

    step_field.bind('keyup', function() {
        setDelay();
    });

    function generateAlphabet() {
        let l = alphabet.length;
        let moves = new Array(l);
        let coeffs = new Array(l);
        let letters = new Array(l);
        let letterIndeces = new Array(l);

        for (let i = 0; i < l; i++)
            coeffs[letterIndeces[i] = i] = Math.random();

        function swap(a, i1, i2) {
            let t = a[i1]; a[i1] = a[i2]; a[i2] = t;
        }

        for (let i = l - 1; i > 1; i--)
            for (let j = 0; j < i; j++)
                if (coeffs[j] > coeffs[j + 1])
                {
                    swap(coeffs, j, j + 1);
                    swap(letterIndeces, j, j + 1);
                }

        for (let i = 0; i < l; i++)
            switch (letters[i] = alphabet[letterIndeces[i]])
            {
            case BOTH: moves[i] = BOTH; continue;
            case LEFT: moves[i] = RIGHT; continue;
            case RIGHT: moves[i] = LEFT; continue;
            }

        let counts = {};
        counts[LEFT] = counts[RIGHT] = counts[BOTH] = 0;

        for (let i = 0; i < l; i++)
        {
            if (moves[i]) continue;
            let cand, rand = Math.random();
            if (rand < 0.333) cand = LEFT;
            else if (rand < 0.666) cand = BOTH;
            else cand = RIGHT;

            if (moves[i - 1] == cand && (moves[i + 1] == cand || moves[i - 2] == cand))
                switch (cand)
                {
                case BOTH: cand = (counts[LEFT] > counts[RIGHT]) ? RIGHT : LEFT; break;
                case LEFT: cand = (counts[RIGHT] > counts[BOTH]) ? BOTH : RIGHT; break;
                case RIGHT:cand = (counts[BOTH] > counts[LEFT]) ? LEFT : BOTH; break;
                }

            counts[cand] = counts[cand] + 1;
            moves[i] = cand;
        }

        return [letters, moves];
    }

    (function nextLetter () {
        if (letterIndex == alphabet.length) {
            continium = generateAlphabet();
            letterIndex = 0;
        }
        let wg = document.getElementById('workGround');
        wg.style.visibility = 'hidden';
        let dw = document.documentElement.clientWidth;
        let dh = document.documentElement.clientHeight;
        if (dh < 50) dh = document.body.clientHeight;
        wg.style.left = Math.ceil(Math.random() * (dw - 300)) + 'px';
        wg.style.top = Math.ceil(Math.random() * (dh - 400)) + 40 + 'px';
        document.getElementById('voiceLetter').innerHTML = continium[0][letterIndex];
        document.getElementById('moveLetter').innerHTML = continium[1][letterIndex];
        wg.style.visibility = 'visible';

        letterIndex++;

        setTimeout(arguments.callee, delay);
    })();

    function setDelay() {
        let n = Number(step_field.val());

        if (isNaN(n) || n > 5000) {
            step_field.val(5000);
            delay = 5000;
        } else if (n < 1) {
            step_field.val(1);
            delay = 1;
        } else {
            delay = n;
        }
    }
});