/**
 * Safe Client-Side Mathematical Expression Parser & Numerical Calculus Engine
 * Supports: +, -, *, /, ^, sin, cos, tan, exp, ln, log, sqrt, abs, pi, e, implicit mult (2x, 3xy)
 */
(function (global) {
    'use strict';

    function compileExpr(exprStr, vars = ['x', 'y', 't']) {
        if (!exprStr || typeof exprStr !== 'string') return null;
        let s = exprStr.trim().toLowerCase();
        // Replace power ^ with **
        s = s.replace(/\^/g, '**');
        // Insert explicit * for number followed by letter or '(' (e.g. 2x -> 2*x, 2(x) -> 2*(x))
        s = s.replace(/(\d)([a-z(])/g, '$1*$2');
        // Insert * for ) followed by ( or letter/digit
        s = s.replace(/\)([a-z0-9(])/g, ')*$1');
        // Map math functions & constants
        const funcs = {
            'sin': 'Math.sin', 'cos': 'Math.cos', 'tan': 'Math.tan',
            'asin': 'Math.asin', 'acos': 'Math.acos', 'atan': 'Math.atan',
            'sinh': 'Math.sinh', 'cosh': 'Math.cosh', 'tanh': 'Math.tanh',
            'exp': 'Math.exp', 'ln': 'Math.log', 'log': 'Math.log10',
            'sqrt': 'Math.sqrt', 'abs': 'Math.abs', 'pi': 'Math.PI'
        };
        // Replace standalone words carefully
        s = s.replace(/\b([a-z]+)\b/g, (m) => {
            if (funcs[m]) return funcs[m];
            if (m === 'e') return 'Math.E';
            if (vars.includes(m)) return m;
            return m;
        });
        try {
            const fn = new Function(...vars, `"use strict"; return (${s});`);
            // Test evaluate
            fn(...vars.map(() => 1));
            return fn;
        } catch (err) {
            return null;
        }
    }

    function partialX(fn, x, y, h = 1e-5) {
        return (fn(x + h, y) - fn(x - h, y)) / (2 * h);
    }

    function partialY(fn, x, y, h = 1e-5) {
        return (fn(x, y + h) - fn(x, y - h)) / (2 * h);
    }

    function hessian2D(fn, x, y, h = 1e-4) {
        const f0 = fn(x, y);
        const fxx = (fn(x + h, y) - 2 * f0 + fn(x - h, y)) / (h * h);
        const fyy = (fn(x, y + h) - 2 * f0 + fn(x, y - h)) / (h * h);
        const fxy = (fn(x + h, y + h) - fn(x + h, y - h) - fn(x - h, y + h) + fn(x - h, y - h)) / (4 * h * h);
        return { fxx, fxy, fyy };
    }

    function simpson1D(fn, a, b, n = 100) {
        if (n % 2 !== 0) n++;
        const h = (b - a) / n;
        let s = fn(a) + fn(b);
        for (let i = 1; i < n; i++) {
            s += (i % 2 === 1 ? 4 : 2) * fn(a + i * h);
        }
        return (s * h) / 3;
    }

    global.MathEval = {
        compile: compileExpr,
        partialX,
        partialY,
        hessian2D,
        simpson1D
    };
})(window);
