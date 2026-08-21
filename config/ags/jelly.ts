export default `
/* jel hover: squash & stretch "boing" */
@keyframes jelly {
    0%   { transform: scale(1, 1); }
    30%  { transform: scale(1.12, 0.88); }
    50%  { transform: scale(0.94, 1.06); }
    70%  { transform: scale(1.04, 0.98); }
    100% { transform: scale(1, 1); }
}

.ws-btn:hover,
.mod:hover,
.tab:hover,
.close-btn:hover {
    animation: jelly 0.45s ease-out;
}

/* panel: yukaridan jel gibi damla */
@keyframes drop {
    0%   { transform: translateY(-24px); opacity: 0; }
    60%  { transform: translateY(6px);   opacity: 1; }
    80%  { transform: translateY(-3px); }
    100% { transform: translateY(0); }
}

.panel-open {
    animation: drop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* workspace noktasi: plop */
@keyframes dotpop {
    0%   { transform: scale(0); }
    70%  { transform: scale(1.3); }
    100% { transform: scale(1); }
}

.ws-dot.on {
    animation: dotpop 0.3s ease-out;
}
`
