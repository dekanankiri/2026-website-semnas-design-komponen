export default function Blur() {
    return (
        <svg width="1160" height="1164" viewBox="0 0 1160 1164" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g filter="url(#filter0_f_9098_2460)">
                <ellipse cx="580" cy="582" rx="230" ry="232" fill="#DAA520" />
            </g>
            <defs>
                <filter id="filter0_f_9098_2460" x="0" y="0" width="1160" height="1164" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                    <feFlood flood-opacity="0" result="BackgroundImageFix" />
                    <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                    <feGaussianBlur stdDeviation="175" result="effect1_foregroundBlur_9098_2460" />
                </filter>
            </defs>
        </svg>
    );
}