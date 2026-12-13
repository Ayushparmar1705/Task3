export function StarIcon({ className = '' }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      width="18"
      height="17"
      viewBox="0 0 18 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8.12885 0.545576C8.51136 -0.133069 9.48864 -0.13307 9.87115 0.545575L11.9493 4.2326C12.092 4.48578 12.3378 4.66435 12.6227 4.72183L16.7714 5.55893C17.5351 5.713 17.8371 6.64245 17.3098 7.21595L14.4455 10.3318C14.2488 10.5457 14.1549 10.8346 14.1883 11.1233L14.6742 15.3277C14.7636 16.1016 13.973 16.676 13.2646 16.3518L9.41616 14.5905C9.1519 14.4695 8.8481 14.4695 8.58384 14.5905L4.73539 16.3518C4.02703 16.676 3.2364 16.1016 3.32584 15.3277L3.81175 11.1233C3.84512 10.8346 3.75124 10.5457 3.55455 10.3318L0.690164 7.21595C0.162938 6.64245 0.464932 5.713 1.22856 5.55893L5.37732 4.72183C5.6622 4.66435 5.90799 4.48578 6.05069 4.2326L8.12885 0.545576Z"
        style={{ fill: 'var(--color-star)' }}
      />
    </svg>
  )
}

export function DownArrowIcon({ className = '' }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      width="40"
      height="47"
      viewBox="0 0 40 47"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M24.6168 29.5771L32.0476 22.042C32.8308 21.2477 34.1124 21.2477 34.8956 22.042L38.6152 25.8137C39.3831 26.5925 39.3831 27.8436 38.6152 28.6223L21.4241 46.0558C20.6408 46.8501 19.3592 46.8501 18.5759 46.0558L1.38479 28.6223C0.616883 27.8436 0.616902 26.5925 1.38483 25.8137L5.10437 22.042C5.88761 21.2477 7.1692 21.2477 7.95244 22.042L15.3832 29.5771V2.5C15.3832 1.39543 16.2787 0.5 17.3832 0.5H22.6168C23.7213 0.5 24.6168 1.39543 24.6168 2.5V29.5771Z"
        style={{ fill: 'var(--color-heading-accent)' }}
      />
    </svg>
  )
}

export function GradientDotIcon({ className = '' }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      width="19"
      height="20"
      viewBox="0 0 19 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="9.5" cy="10" r="9.5" fill="url(#taptix_benefit_dot)" />
      <defs>
        <linearGradient
          id="taptix_benefit_dot"
          x1="2.36633"
          y1="-6.32812"
          x2="19"
          y2="24.25"
          gradientUnits="userSpaceOnUse"
        >
          <stop style={{ stopColor: 'var(--color-accent-blue)' }} />
          <stop offset="0.498747" style={{ stopColor: 'var(--color-accent-peach)' }} />
          <stop offset="1" style={{ stopColor: 'var(--color-accent-pink)' }} />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function CheckCircleIcon({ className = '' }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      width="52"
      height="52"
      viewBox="0 0 52 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5 26.5C5 15.7304 13.825 7 24.7112 7C31.0323 7 36.6565 9.94587 40.2599 14.5149C40.7765 15.1699 40.5819 16.1128 39.8842 16.5703L37.5616 18.0931C36.8737 18.5442 35.9567 18.3507 35.4283 17.7202C32.8728 14.6707 29.0198 12.7353 24.7112 12.7353C17.0268 12.7353 10.7974 18.898 10.7974 26.5C10.7974 34.102 17.0268 40.2647 24.7112 40.2647C30.8785 40.2647 36.114 36.2928 37.9365 30.792C38.1962 30.008 38.9808 29.4869 39.7893 29.6552L42.5251 30.2245C43.3386 30.3939 43.8651 31.195 43.6291 31.9917C41.231 40.0871 33.6721 46 24.7112 46C13.825 46 5 37.2696 5 26.5Z"
        style={{ fill: 'var(--color-check-dark)' }}
      />
      <path
        d="M44.9093 11.9831C45.5084 12.571 45.5084 13.5361 44.9093 14.1241L25.7094 32.9687C25.126 33.5414 24.1914 33.5414 23.608 32.9687L16.0907 25.5905C15.4916 25.0026 15.4916 24.0375 16.0907 23.4495L18.0793 21.4977C18.6627 20.9251 19.5973 20.9251 20.1807 21.4977L24.6587 25.8929L40.8193 10.0313C41.4027 9.45863 42.3373 9.45863 42.9207 10.0313L44.9093 11.9831Z"
        style={{ fill: 'var(--color-check)' }}
      />
    </svg>
  )
}

export function HamburgerIcon({ className = '' }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="0.5" y="0.5" width="23" height="23" style={{ stroke: 'var(--color-black)' }} />
      <rect x="1" y="11" width="22" height="2" rx="1" style={{ fill: 'var(--color-hamburger-bar)' }} />
      <rect x="1" y="18" width="22" height="2" rx="1" style={{ fill: 'var(--color-hamburger-bar)' }} />
      <rect x="1" y="4" width="22" height="2" rx="1" style={{ fill: 'var(--color-hamburger-bar)' }} />
    </svg>
  )
}

export function CloseIcon({ className = '' }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M28.125 6.5C28.4897 6.50009 28.8398 6.64542 29.0977 6.90332C29.3554 7.16127 29.5 7.5113 29.5 7.87598C29.4999 8.24069 29.3556 8.59074 29.0977 8.84863L19.9434 18.001L29.0977 27.1533C29.2252 27.281 29.3264 27.4329 29.3955 27.5996C29.4645 27.7664 29.5 27.9454 29.5 28.126C29.5 28.3065 29.4646 28.4856 29.3955 28.6523C29.3264 28.8191 29.2253 28.971 29.0977 29.0986C28.97 29.2263 28.8182 29.3274 28.6514 29.3965C28.4846 29.4656 28.3055 29.5009 28.125 29.501C27.9445 29.501 27.7654 29.4655 27.5986 29.3965C27.4319 29.3274 27.28 29.2262 27.1523 29.0986L18 19.9443L8.84766 29.0986C8.58976 29.3565 8.23971 29.5009 7.875 29.501C7.51033 29.501 7.16029 29.3564 6.90234 29.0986C6.64445 28.8407 6.49912 28.4907 6.49902 28.126C6.49902 27.7611 6.64436 27.4113 6.90234 27.1533L16.0547 18.001L6.90234 8.84863C6.64445 8.59074 6.49912 8.24069 6.49902 7.87598C6.49902 7.51114 6.64436 7.1613 6.90234 6.90332C7.16032 6.64534 7.51016 6.5 7.875 6.5C8.23971 6.50009 8.58976 6.64542 8.84766 6.90332L18 16.0557L27.1523 6.90332C27.4103 6.64534 27.7602 6.5 28.125 6.5Z"
        strokeWidth="0.5"
        style={{ fill: 'var(--color-hamburger-bar)', stroke: 'var(--color-hamburger-bar)' }}
      />
    </svg>
  )
}

export function PlaystoreIcon({ className = '' }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      width="29"
      height="28"
      viewBox="0 0 29 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3.85802 2.56503C3.58237 2.84636 3.42285 3.28437 3.42285 3.85161V24.0848C3.42285 24.652 3.58237 25.09 3.85802 25.3713L3.92605 25.4331L15.5547 14.0997V13.8321L3.92605 2.4987L3.85802 2.56503Z"
        fill="currentColor"
      />
      <path
        d="M20.8348 17.8779L16.9629 14.0982V13.8306L20.8395 10.0509L20.9263 10.1001L25.5173 12.647C26.8275 13.3697 26.8275 14.5591 25.5173 15.2865L20.9263 17.8288L20.8348 17.8779Z"
        fill="currentColor"
      />
      <path
        d="M20.2226 18.5333L16.2592 14.669L4.5625 26.0744C4.99767 26.5204 5.7073 26.5742 6.5143 26.1282L20.2226 18.5333Z"
        fill="currentColor"
      />
      <path
        d="M20.2226 9.3969L6.5143 1.80204C5.7073 1.3606 4.99767 1.41434 4.5625 1.86036L16.2592 13.2612L20.2226 9.3969Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function AppstoreIcon({ className = '' }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      width="29"
      height="28"
      viewBox="0 0 29 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M22.0398 13.8267C22.0105 10.542 24.7098 8.94402 24.8333 8.86962C23.3045 6.62445 20.935 6.31768 20.1023 6.29322C18.1122 6.08226 16.1818 7.49276 15.168 7.49276C14.134 7.49276 12.5729 6.31361 10.8903 6.34826C8.72517 6.38189 6.69964 7.64461 5.58874 9.60545C3.29611 13.6036 5.00597 19.4789 7.20248 22.7106C8.30125 24.2934 9.58516 26.0606 11.2657 25.9984C12.9098 25.9301 13.5239 24.9426 15.5079 24.9426C17.4738 24.9426 18.0505 25.9984 19.7644 25.9587C21.5289 25.9301 22.6398 24.3688 23.7001 22.7718C24.9698 20.9577 25.4798 19.1712 25.5 19.0794C25.4585 19.0652 22.0732 17.7637 22.0398 13.8267Z"
        fill="currentColor"
      />
      <path
        d="M18.8022 4.16729C19.6865 3.05336 20.2915 1.53789 20.1236 0C18.8437 0.0570722 17.2431 0.891753 16.3214 1.98122C15.5059 2.94125 14.7775 4.51482 14.9656 5.99462C16.4033 6.10264 17.8795 5.26389 18.8022 4.16729Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function HappyEmojiDeco({ className = '' }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      width="47"
      height="47"
      viewBox="0 0 47 47"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_2607_6239)">
        <g filter="url(#filter0_i_2607_6239)">
          <circle
            cx="23.2493"
            cy="23.251"
            r="16.875"
            transform="rotate(20.9778 23.2493 23.251)"
            fill="url(#paint0_linear_2607_6239)"
          />
        </g>
        <g filter="url(#filter1_i_2607_6239)">
          <path
            d="M15.5043 20.2181C13.2114 18.7083 10.1286 19.3432 8.6188 21.6362C5.88506 25.7879 8.3065 32.7931 10.3705 35.4106C13.5906 36.2724 20.9824 35.7288 23.7162 31.577C25.226 29.2841 24.5911 26.2013 22.2981 24.6915C20.8941 23.767 19.1933 23.6465 17.7396 24.2189C17.7158 23.4216 17.5001 22.6417 17.111 21.9453C16.722 21.2489 16.1708 20.6564 15.5043 20.2181Z"
            fill="url(#paint1_linear_2607_6239)"
          />
        </g>
        <path
          d="M20.3999 28.5844C22.1721 29.7043 23.4433 29.5505 30.7382 28.3314L29.0748 33.7179C25.3341 35.0949 21.7892 36.5471 18.9669 35.465C16.3401 34.4578 14.9759 29.1153 19.6615 30.5102C18.0048 29.0718 18.7836 27.5631 20.3999 28.5844Z"
          fill="url(#paint2_linear_2607_6239)"
        />
        <path
          d="M13.6274 20.0296C11.692 19.224 13.5542 19.5543 10.3555 12.8857L7.39838 17.977C7.09178 20.8715 6.31471 23.4731 8.82325 25.1594C11.158 26.7289 16.313 24.7719 12.4768 21.7413C14.6064 22.2691 15.3925 20.7642 13.6274 20.0296Z"
          fill="url(#paint3_linear_2607_6239)"
        />
        <g filter="url(#filter2_i_2607_6239)">
          <ellipse
            cx="19.3225"
            cy="14.1147"
            rx="2.4375"
            ry="2.625"
            transform="rotate(20.9778 19.3225 14.1147)"
            fill="black"
          />
        </g>
        <g filter="url(#filter3_i_2607_6239)">
          <ellipse
            cx="29.8274"
            cy="18.142"
            rx="2.4375"
            ry="2.625"
            transform="rotate(20.9778 29.8274 18.142)"
            fill="black"
          />
        </g>
        <path
          d="M31.1383 13.0388C31.9597 13.2565 33.7188 14.2177 34.8131 16.3782L34.917 16.5911L34.9315 16.6268C34.9943 16.8061 34.9124 17.0074 34.7367 17.0899C34.5609 17.1723 34.3536 17.1066 34.2559 16.9435L34.2379 16.9096L34.1437 16.7166C33.1518 14.7588 31.5736 13.9299 30.9459 13.7636C30.7459 13.7105 30.6267 13.5055 30.6796 13.3054C30.7327 13.1052 30.9381 12.9858 31.1383 13.0388Z"
          fill="#B67400"
          fillOpacity="0.7"
        />
        <path
          d="M22.1083 9.57725C21.3519 9.19 19.4011 8.72874 17.143 9.60388L16.9234 9.69266L16.8887 9.70955C16.7221 9.80092 16.6484 10.0053 16.724 10.1841C16.7996 10.3629 16.9978 10.4527 17.1794 10.3968L17.2154 10.3835L17.4146 10.303C19.4611 9.51021 21.1889 9.94889 21.7668 10.2449C21.9511 10.3391 22.1768 10.2663 22.2712 10.0821C22.3656 9.89778 22.2927 9.67164 22.1083 9.57725Z"
          fill="#B67400"
          fillOpacity="0.7"
        />
        <path
          d="M18.0275 20.2952C17.8116 19.8108 18.8589 20.4132 22.1853 21.6886C25.5117 22.964 26.7402 23.2342 26.2558 23.4501C25.7714 23.666 22.9412 23.384 21.7154 22.9141C20.4896 22.4441 18.2433 20.7796 18.0275 20.2952Z"
          fill="#A2600A"
          fillOpacity="0.8"
        />
      </g>
      <defs>
        <filter
          id="filter0_i_2607_6239"
          x="6.37012"
          y="6.37109"
          width="33.7588"
          height="33.7598"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="1.875" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 0.933333 0 0 0 0 0.345098 0 0 0 0.9 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_2607_6239" />
        </filter>
        <filter
          id="filter1_i_2607_6239"
          x="7.39746"
          y="19.3984"
          width="17.1387"
          height="16.3604"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="1.14375" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.614002 0 0 0 0 0.176762 0 0 0 0 0.00389902 0 0 0 1 0"
          />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_2607_6239" />
        </filter>
        <filter
          id="filter2_i_2607_6239"
          x="16.8594"
          y="11.5127"
          width="4.92578"
          height="5.5791"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feMorphology radius="0.75" operator="erode" in="SourceAlpha" result="effect1_innerShadow_2607_6239" />
          <feOffset dy="0.375" />
          <feGaussianBlur stdDeviation="1.06875" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_2607_6239" />
        </filter>
        <filter
          id="filter3_i_2607_6239"
          x="27.3643"
          y="15.54"
          width="4.92578"
          height="5.5791"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feMorphology radius="0.75" operator="erode" in="SourceAlpha" result="effect1_innerShadow_2607_6239" />
          <feOffset dy="0.375" />
          <feGaussianBlur stdDeviation="1.06875" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_2607_6239" />
        </filter>
        <linearGradient
          id="paint0_linear_2607_6239"
          x1="31.445"
          y1="8.7867"
          x2="22.1365"
          y2="39.7919"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFEE58" />
          <stop offset="1" stopColor="#FFAB2E" stopOpacity="0.8" />
        </linearGradient>
        <linearGradient
          id="paint1_linear_2607_6239"
          x1="21.9581"
          y1="25.7942"
          x2="7.15981"
          y2="29.1986"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FF9368" />
          <stop offset="1" stopColor="#BC1422" />
        </linearGradient>
        <linearGradient
          id="paint2_linear_2607_6239"
          x1="22.1801"
          y1="31.2751"
          x2="28.8642"
          y2="32.5817"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.154157" stopColor="#EAC041" />
          <stop offset="0.480586" stopColor="#EAC041" stopOpacity="0.820813" />
          <stop offset="0.773407" stopColor="#EAC041" stopOpacity="0.475221" />
          <stop offset="1" stopColor="#FFAB2E" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id="paint3_linear_2607_6239"
          x1="10.4299"
          y1="20.545"
          x2="8.40167"
          y2="17.6491"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.154157" stopColor="#EAC041" />
          <stop offset="0.480586" stopColor="#EAC041" stopOpacity="0.886275" />
          <stop offset="0.773407" stopColor="#EAC041" stopOpacity="0.475221" />
          <stop offset="1" stopColor="#FFAB2E" stopOpacity="0" />
        </linearGradient>
        <clipPath id="clip0_2607_6239">
          <rect width="36" height="36" fill="white" transform="translate(12.8867) rotate(20.9778)" />
        </clipPath>
      </defs>
    </svg>
  )
}

export function QuoteDeco({ className = '', ...props }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      width="40"
      height="33"
      viewBox="0 0 40 33"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M17.85 24.0068C17.85 26.3058 17.01 28.2954 15.33 29.9754C13.6499 31.6554 11.6162 32.4955 9.22879 32.4955C7.01822 32.4955 5.0287 31.6554 3.26024 29.9754C1.5802 28.2954 0.56334 26.3501 0.209648 24.1395C-0.409313 19.7183 0.342283 15.3414 2.46443 11.0087C4.67501 6.58751 7.85824 3.13902 12.0141 0.663172C13.3405 -0.221058 14.4458 -0.221058 15.33 0.663172C16.3026 1.45898 16.17 2.299 14.9321 3.18323C13.4289 4.42115 12.0141 5.92434 10.6878 7.6928C9.44985 9.46126 8.60983 11.5392 8.16772 13.9266C7.90245 15.253 8.34456 15.9161 9.49406 15.9161C11.8815 15.9161 13.871 16.7119 15.4626 18.3036C17.0542 19.8952 17.85 21.7963 17.85 24.0068ZM40 24.0068C40 26.3058 39.16 28.2954 37.4799 29.9754C35.7999 31.6554 33.7662 32.4955 31.3788 32.4955C29.1682 32.4955 27.1787 31.6554 25.4102 29.9754C23.7302 28.2954 22.7133 26.3501 22.3596 24.1395C21.7406 19.7183 22.4922 15.3414 24.6144 11.0087C26.825 6.58751 30.0082 3.13902 34.1641 0.663172C35.4904 -0.221058 36.5957 -0.221058 37.4799 0.663172C38.4526 1.45898 38.32 2.299 37.082 3.18323C35.5788 4.42115 34.1641 5.92434 32.8377 7.6928C31.5998 9.46126 30.7598 11.5392 30.3177 13.9266C30.0524 15.253 30.4945 15.9161 31.644 15.9161C34.0314 15.9161 36.021 16.7119 37.6126 18.3036C39.2042 19.8952 40 21.7963 40 24.0068Z"
        fill="url(#paint0_linear_2607_6274)"
      />
      <defs>
        <linearGradient
          id="paint0_linear_2607_6274"
          x1="4.98175"
          y1="-11.6781"
          x2="41.8237"
          y2="-6.96604"
          gradientUnits="userSpaceOnUse"
        >
          <stop style={{ stopColor: 'var(--color-accent-blue)' }} />
          <stop offset="0.498747" style={{ stopColor: 'var(--color-accent-peach)' }} />
          <stop offset="1" style={{ stopColor: 'var(--color-accent-pink)' }} />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function HeartDeco({ className = '', ...props }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      width="74"
      height="74"
      viewBox="0 0 74 74"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_2607_6357)">
        <g filter="url(#filter0_i_2607_6357)">
          <path
            d="M19.9236 23.176C13.2711 25.8299 10.0295 33.3746 12.6834 40.0271C17.4889 52.0728 36.0933 57.3442 44.7748 56.8332C51.4241 51.2281 61.2913 34.5983 56.4858 22.5526C53.8319 15.9002 46.2872 12.6585 39.6347 15.3125C35.561 16.9376 32.7652 20.3974 31.821 24.3625C30.079 23.2238 28.0883 22.5214 26.0174 22.3149C23.9464 22.1083 21.8562 22.4037 19.9236 23.176Z"
            fill="url(#paint0_linear_2607_6357)"
          />
        </g>
      </g>
      <defs>
        <filter
          id="filter0_i_2607_6357"
          x="11.7568"
          y="14.3857"
          width="46.0029"
          height="42.4814"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="8.05366" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 0.737255 0 0 0 0 0.572549 0 0 0 0.9 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_2607_6357" />
        </filter>
        <linearGradient
          id="paint0_linear_2607_6357"
          x1="41.487"
          y1="17.6857"
          x2="46.4751"
          y2="56.6154"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FF416D" />
          <stop offset="1" stopColor="#FFBC92" />
        </linearGradient>
        <clipPath id="clip0_2607_6357">
          <rect width="56.5913" height="56.5913" fill="white" transform="translate(0 20.9688) rotate(-21.749)" />
        </clipPath>
      </defs>
    </svg>
  )
}

export function SurprisedEmojiDeco({ className = '', ...props }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      width="78"
      height="78"
      viewBox="0 0 78 78"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_2759_1644)" filter="url(#filter0_f_2759_1644)">
        <g filter="url(#filter1_i_2759_1644)">
          <circle
            cx="38.6908"
            cy="38.6905"
            r="28.5938"
            transform="rotate(-18.7674 38.6908 38.6905)"
            fill="url(#paint0_linear_2759_1644)"
          />
        </g>
        <g filter="url(#filter2_i_2759_1644)">
          <circle cx="25.9927" cy="31.9321" r="4.76562" transform="rotate(-18.7674 25.9927 31.9321)" fill="black" />
        </g>
        <g filter="url(#filter3_i_2759_1644)">
          <circle cx="44.0416" cy="25.7993" r="4.76562" transform="rotate(-18.7674 44.0416 25.7993)" fill="black" />
        </g>
        <path
          d="M40.4386 15.9538C41.7078 15.479 43.2155 15.3486 44.5793 15.8615L44.8498 15.9727L44.9077 16.0022C45.1871 16.1625 45.3051 16.5115 45.171 16.8119C45.0368 17.1123 44.698 17.2576 44.3922 17.1565L44.3318 17.1331L44.1316 17.0511C43.1195 16.6712 41.939 16.7492 40.8837 17.1441C39.8161 17.5436 38.9887 18.2236 38.6219 18.918L38.555 19.0567C38.4141 19.3781 38.0392 19.5246 37.7178 19.3838C37.3964 19.2429 37.2499 18.868 37.3907 18.5466L37.4937 18.3327C38.0479 17.2753 39.1816 16.4241 40.4386 15.9538Z"
          fill="#B67400"
          fillOpacity="0.7"
        />
        <path
          d="M22.8515 21.9301C21.5558 22.3268 20.2807 23.142 19.5117 24.3796L19.365 24.6326L19.3371 24.6912C19.2132 24.9886 19.3322 25.3372 19.6216 25.4937C19.9111 25.6502 20.2682 25.559 20.4491 25.2925L20.4827 25.2372L20.5915 25.0501C21.1626 24.1323 22.1463 23.475 23.2237 23.1452C24.3137 22.8115 25.3841 22.8467 26.0981 23.1738L26.2356 23.2431C26.5431 23.4121 26.9297 23.2999 27.0988 22.9924C27.2678 22.6849 27.1556 22.2983 26.8481 22.1292L26.6361 22.0224C25.5524 21.5215 24.1348 21.5372 22.8515 21.9301Z"
          fill="#B67400"
          fillOpacity="0.7"
        />
        <path
          d="M49.7946 47.6687C51.2059 51.8221 49.6475 56.1074 44.8296 57.7445C40.0116 59.3816 36.1651 56.9329 34.7538 52.7795C33.3425 48.626 34.1854 42.235 39.0033 40.5979C43.8213 38.9608 48.3833 43.5153 49.7946 47.6687Z"
          fill="#702E00"
          fillOpacity="0.8"
        />
      </g>
      <defs>
        <filter
          id="filter0_f_2759_1644"
          x="-4"
          y="-4"
          width="85.3823"
          height="85.3818"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feGaussianBlur stdDeviation="2" result="effect1_foregroundBlur_2759_1644" />
        </filter>
        <filter
          id="filter1_i_2759_1644"
          x="10.0894"
          y="10.0889"
          width="57.2031"
          height="57.2031"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="3.17708" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 0.933333 0 0 0 0 0.345098 0 0 0 0.9 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_2759_1644" />
        </filter>
        <filter
          id="filter2_i_2759_1644"
          x="21.2256"
          y="27.165"
          width="9.53418"
          height="10.1696"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feMorphology radius="1.27083" operator="erode" in="SourceAlpha" result="effect1_innerShadow_2759_1644" />
          <feOffset dy="0.635417" />
          <feGaussianBlur stdDeviation="1.81094" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_2759_1644" />
        </filter>
        <filter
          id="filter3_i_2759_1644"
          x="39.2744"
          y="21.0322"
          width="9.53418"
          height="10.1696"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feMorphology radius="1.27083" operator="erode" in="SourceAlpha" result="effect1_innerShadow_2759_1644" />
          <feOffset dy="0.635417" />
          <feGaussianBlur stdDeviation="1.81094" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_2759_1644" />
        </filter>
        <linearGradient
          id="paint0_linear_2759_1644"
          x1="52.5779"
          y1="14.1816"
          x2="36.8051"
          y2="66.7181"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFEE58" />
          <stop offset="1" stopColor="#FFAB2E" stopOpacity="0.8" />
        </linearGradient>
        <clipPath id="clip0_2759_1644">
          <rect width="61" height="61" fill="white" transform="translate(0 19.625) rotate(-18.7674)" />
        </clipPath>
      </defs>
    </svg>
  )
}

export function ThumbDeco({ className = '', ...props }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      width="92"
      height="92"
      viewBox="0 0 92 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_2759_1653)">
        <g filter="url(#filter0_i_2759_1653)">
          <path
            d="M63.5923 25.7965C64.3289 25.3712 65.1095 25.1094 65.9342 25.011C66.7588 24.9126 67.5585 24.9672 68.3331 25.1748C69.1077 25.3824 69.8369 25.7294 70.5208 26.216C71.2047 26.7026 71.7553 27.3291 72.1726 28.0956C72.5216 28.7 72.7597 29.3306 72.8871 29.9874L78.1966 55.9338C78.324 56.5906 78.3485 57.2438 78.2703 57.8934C78.192 58.543 78.0244 59.1686 77.7674 59.7703C77.5103 60.372 77.161 60.9011 76.7194 61.3575C76.2778 61.814 75.7657 62.2356 75.1831 62.6223L60.6771 70.9973C57.2962 72.9493 53.6618 74.1788 49.774 74.6857C48.0978 74.9231 46.4979 75.2927 44.9744 75.7946C43.4509 76.2964 41.9431 76.9781 40.451 77.8396L35.0112 80.9802C33.0084 82.1365 30.4474 81.4503 29.291 79.4475L18.8223 61.3151C17.6659 59.3122 18.3521 56.7512 20.355 55.5948L24.9164 52.9613C26.1441 52.2525 27.1654 51.3606 27.9803 50.2857C28.7952 49.2108 29.3957 47.9827 29.7818 46.6013L37.2463 18.8329C37.4459 18.0881 37.7054 17.4471 38.025 16.9101C38.3445 16.373 38.8442 15.9082 39.5242 15.5156C40.1475 15.1558 40.7985 14.931 41.4771 14.8414C42.1557 14.7519 42.8282 14.8043 43.4945 14.9988C44.1609 15.1933 44.76 15.4896 45.292 15.8876C45.824 16.2856 46.2848 16.8003 46.6745 17.4315C47.5578 18.9615 48.2275 20.514 48.6836 22.0891C49.1396 23.6642 49.4352 25.332 49.5702 27.0925C49.6613 28.1228 49.8146 29.1298 50.03 30.1135C50.2454 31.0972 50.573 32.0791 51.0129 33.0592L63.5923 25.7965Z"
            fill="url(#paint0_linear_2759_1653)"
          />
        </g>
      </g>
      <defs>
        <filter
          id="filter0_i_2759_1653"
          x="18.2607"
          y="14.7988"
          width="60.0542"
          height="66.7432"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="5" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.666667 0 0 0 0 0.635294 0 0 0 0 1 0 0 0 0.9 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_2759_1653" />
        </filter>
        <linearGradient
          id="paint0_linear_2759_1653"
          x1="46.6691"
          y1="16.2258"
          x2="60.678"
          y2="70.9968"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#A2D5FF" />
          <stop offset="1" stopColor="#AAA2FF" />
        </linearGradient>
        <clipPath id="clip0_2759_1653">
          <rect width="67" height="67" fill="white" transform="translate(0 33.5) rotate(-30)" />
        </clipPath>
      </defs>
    </svg>
  )
}

export function NodesDeco({ className = '', ...props }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      width="84"
      height="84"
      viewBox="0 0 84 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g filter="url(#filter0_f_3132_1123)">
        <g filter="url(#filter1_i_3132_1123)">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M51.8037 25.6424C53.2567 20.7155 58.4521 17.9022 63.4004 19.3614C64.5762 19.7047 65.6729 20.2764 66.6278 21.0437C67.5826 21.811 68.3769 22.7589 68.9653 23.8333C69.5537 24.9077 69.9246 26.0875 70.0568 27.3053C70.189 28.523 70.08 29.7549 69.736 30.9306C68.2823 35.8602 63.0869 38.6734 58.1359 37.2134C56.9484 36.8642 55.8421 36.2827 54.881 35.5026C53.9199 34.7226 53.1233 33.7595 52.5372 32.6693L37.6342 37.46C37.4714 39.2835 36.7755 41.0188 35.6331 42.4494L46.6036 55.4057C48.592 54.5721 50.8074 54.4512 52.8748 55.0635C54.0506 55.4072 55.1471 55.9791 56.1017 56.7467C57.0563 57.5143 57.8503 58.4625 58.4383 59.537C59.0264 60.6116 59.3969 61.7915 59.5288 63.0093C59.6607 64.2271 59.5513 65.459 59.207 66.6345C57.754 71.5614 52.5586 74.3747 47.6076 72.9147C46.4321 72.5711 45.3358 71.9993 44.3813 71.2319C43.4268 70.4645 42.6328 69.5166 42.0447 68.4424C41.4566 67.3681 41.0859 66.1885 40.9538 64.9709C40.8217 63.7534 40.9307 62.5217 41.2747 61.3463C41.6416 60.0942 42.2704 58.9344 43.1193 57.9436L32.233 45.0965C30.1786 46.035 27.8539 46.1982 25.6885 45.5561C24.5127 45.2124 23.4162 44.6404 22.4616 43.8729C21.507 43.1053 20.713 42.1571 20.1249 41.0826C19.5369 40.008 19.1664 38.8281 19.0345 37.6103C18.9026 36.3924 19.012 35.1606 19.3563 33.985C19.7052 32.8111 20.2819 31.7173 21.0536 30.7663C21.8252 29.8153 22.7767 29.0256 23.8536 28.4423C24.9305 27.859 26.1117 27.4936 27.3299 27.367C28.548 27.2403 29.7792 27.3549 30.953 27.7041C33.802 28.5443 35.9458 30.6114 36.9808 33.1519L51.427 28.5087C51.401 27.5394 51.5281 26.572 51.8037 25.6424Z"
            fill="url(#paint0_linear_3132_1123)"
          />
        </g>
      </g>
      <defs>
        <filter
          id="filter0_f_3132_1123"
          x="-8.99805"
          y="-9"
          width="101.215"
          height="101.215"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feGaussianBlur stdDeviation="4.5" result="effect1_foregroundBlur_3132_1123" />
        </filter>
        <filter
          id="filter1_i_3132_1123"
          x="18.9805"
          y="18.9766"
          width="51.1309"
          height="54.3242"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset />
          <feGaussianBlur stdDeviation="5" />
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.0470588 0 0 0 0 0.913725 0 0 0 0 0.321569 0 0 0 0.9 0" />
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow_3132_1123" />
        </filter>
        <linearGradient
          id="paint0_linear_3132_1123"
          x1="59.5336"
          y1="22.379"
          x2="28.6296"
          y2="65.0958"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#A3E90C" />
          <stop offset="1" stopColor="#0CE952" stopOpacity="0.5" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function NodesCheckIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="52"
      height="52"
      viewBox="0 0 52 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M23 39C23 43.9706 18.9706 48 14 48C9.02944 48 5 43.9706 5 39C5 34.0294 9.02944 30 14 30C18.9706 30 23 34.0294 23 39Z"
        fill="var(--color-nodes-dark)"
      />
      <path
        d="M23 14C23 18.9706 18.9706 23 14 23C9.02944 23 5 18.9706 5 14C5 9.02944 9.02944 5 14 5C18.9706 5 23 9.02944 23 14Z"
        fill="var(--color-nodes-dark)"
      />
      <path
        d="M39 5C43.9706 5 48 9.02944 48 14C48 18.9706 43.9706 23 39 23C35.1367 23 31.8439 20.5653 30.5681 17.1469C30.3231 16.4906 29.7284 16 29.0279 16H23.9721C23.2716 16 22.6769 16.4906 22.4319 17.1469C21.5217 19.585 19.5851 21.5209 17.1469 22.4309C16.4906 22.6759 16 23.2706 16 23.9711V29.0279C16 29.7284 16.4906 30.3231 17.1469 30.5681C20.5653 31.8439 23 35.1367 23 39C23 43.9706 18.9706 48 14 48C9.02944 48 5 43.9706 5 39C5 35.1367 7.43465 31.8439 10.8531 30.5681C11.5094 30.3231 12 29.7284 12 29.0279V23.9711C12 23.2706 11.5094 22.6759 10.8531 22.431C7.43474 21.1553 5 17.8633 5 14C5 9.02944 9.02944 5 14 5C17.8633 5 21.1561 7.43465 22.4319 10.8531C22.6769 11.5094 23.2716 12 23.9721 12H29.0279C29.7284 12 30.3231 11.5094 30.5681 10.8531C31.8439 7.43465 35.1367 5 39 5ZM14 33C10.6863 33 8 35.6863 8 39C8 42.3137 10.6863 45 14 45C17.3137 45 20 42.3137 20 39C20 35.6863 17.3137 33 14 33ZM14 8C10.6863 8 8 10.6863 8 14C8 17.3137 10.6863 20 14 20C17.3137 20 20 17.3137 20 14C20 10.6863 17.3137 8 14 8ZM39 8C35.6863 8 33 10.6863 33 14C33 17.3137 35.6863 20 39 20C42.3137 20 45 17.3137 45 14C45 10.6863 42.3137 8 39 8Z"
        fill="var(--color-nodes-pink)"
      />
      <path
        d="M45.7675 32.7675C46.3533 33.3533 46.3533 34.303 45.7675 34.8888L35.9747 44.6815C35.3889 45.2673 34.4392 45.2673 33.8534 44.6815L29.0607 39.8888C28.4749 39.303 28.4749 38.3533 29.0607 37.7675L29.7675 37.0607C30.3533 36.4749 31.303 36.4749 31.8888 37.0607L34.9141 40.0859L42.9393 32.0607C43.5251 31.4749 44.4749 31.4749 45.0607 32.0607L45.7675 32.7675Z"
        fill="var(--color-nodes-mint)"
      />
    </svg>
  )
}

export function AlarmClockIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="52"
      height="52"
      viewBox="0 0 52 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M25.5 11C36.2696 11 45 19.7304 45 30.5C45 41.2696 36.2696 50 25.5 50C14.7304 50 6 41.2696 6 30.5C6 19.7304 14.7304 11 25.5 11ZM25.5 17C18.0442 17 12 23.0442 12 30.5C12 37.9558 18.0442 44 25.5 44C32.9558 44 39 37.9558 39 30.5C39 23.0442 32.9558 17 25.5 17Z"
        fill="var(--color-alarm-dark)"
      />
      <path
        d="M26.5001 20.9998C27.3285 20.9998 28.0001 21.6714 28.0001 22.4998V29.6477C28.0001 30.1387 28.2403 30.5986 28.6434 30.879L36.9818 36.6804C37.6618 37.1534 37.8296 38.0881 37.3566 38.7681L35.6437 41.2311C35.1707 41.9112 34.2358 42.0791 33.5557 41.606L22.6434 34.0148C22.2404 33.7343 22.0001 33.2744 22.0001 32.7834V22.4998C22.0001 21.6714 22.6716 20.9998 23.5001 20.9998H26.5001Z"
        fill="var(--color-alarm-accent)"
      />
      <path
        d="M35.5346 4.59829C35.8299 3.82417 36.6982 3.4327 37.4557 3.76836C41.0763 5.37271 44.7006 7.84715 47.7088 10.905C48.2897 11.4955 48.2351 12.4463 47.618 12.9989L45.3821 15.0009C44.7649 15.5534 43.8193 15.4978 43.2322 14.9134C40.8711 12.5634 38.0664 10.6483 35.3129 9.38431C34.56 9.03872 34.17 8.17559 34.4652 7.40161L35.5346 4.59829Z"
        fill="var(--color-alarm-accent)"
      />
      <path
        d="M16.5346 6.99927C16.8299 7.77324 16.4398 8.63638 15.687 8.98197C12.9334 10.2459 10.1287 12.1611 7.7676 14.5111C7.18048 15.0955 6.23494 15.151 5.61772 14.5985L3.38228 12.5975C2.76499 12.0449 2.71024 11.094 3.29125 10.5034C6.29946 7.44556 9.92372 4.97124 13.5443 3.36693C14.3017 3.0313 15.17 3.42268 15.4653 4.19671L16.5346 6.99927Z"
        fill="var(--color-alarm-accent)"
      />
    </svg>
  )
}

export function AdFreeIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.001 10.333C12.4471 10.3333 12.8393 10.6296 12.9619 11.0586L15.6289 20.3916C15.6289 20.3916 15.8659 21.376 14.9247 21.6279C13.9836 21.8798 13.7061 20.9414 13.7061 20.9414L13.3418 19.666H10.6602L10.2959 20.9414C10.1441 21.4721 9.59035 21.7792 9.05957 21.6279C8.52854 21.4762 8.2204 20.9226 8.37207 20.3916L11.0391 11.0586L11.0977 10.9043C11.2611 10.5601 11.6104 10.333 12.001 10.333ZM11.2314 17.666H12.7705L12 14.9727L11.2314 17.666Z"
        fill="url(#features_adfree_grad0)"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M18.001 10.333C19.6044 10.3331 21.1848 10.6937 22.3857 11.627C23.6267 12.5915 24.3339 14.0684 24.334 16C24.3339 17.9316 23.6268 19.4085 22.3857 20.373C21.1848 21.3063 19.6044 21.6659 18.001 21.666C17.4487 21.666 17.001 21.2183 17.001 20.666V11.333L17.0059 11.2305C17.0573 10.7265 17.4834 10.333 18.001 10.333ZM19.001 19.6025C19.887 19.4864 20.6202 19.211 21.1582 18.793C21.8468 18.2576 22.3339 17.4008 22.334 16C22.3339 14.5989 21.8471 13.7414 21.1582 13.2061C20.6202 12.788 19.8871 12.5117 19.001 12.3955V19.6025Z"
        fill="url(#features_adfree_grad1)"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 1.66699C23.916 1.66699 30.3338 8.08407 30.334 16C30.3339 23.916 23.916 30.334 16 30.334C8.08415 30.3338 1.66712 23.9159 1.66699 16C1.66717 8.08418 8.08418 1.66717 16 1.66699ZM16 3.66699C12.9543 3.66707 10.1682 4.77285 8.0166 6.60254L9.37402 7.95996L9.44238 8.03613C9.76252 8.4289 9.74006 9.00799 9.37402 9.37402C9.00799 9.74006 8.4289 9.76252 8.03613 9.44238L7.95996 9.37402L6.60254 8.0166C4.77298 10.1682 3.66707 12.9545 3.66699 16C3.66712 22.8113 9.18872 28.3338 16 28.334C19.0457 28.334 21.8316 27.2272 23.9834 25.3975L22.627 24.041L22.5576 23.9648C22.2374 23.5721 22.2609 22.993 22.627 22.627C22.993 22.2609 23.5721 22.2374 23.9648 22.5576L24.041 22.627L25.3975 23.9834C27.2273 21.8316 28.3339 19.0457 28.334 16C28.3338 9.18864 22.8114 3.66699 16 3.66699Z"
        fill="url(#features_adfree_grad2)"
      />
      <defs>
        <linearGradient id="features_adfree_grad0" x1="5.23729" y1="-8.63521" x2="31.7863" y2="-5.8767" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--color-accent-blue)" />
          <stop offset="0.498747" stopColor="var(--color-accent-peach)" />
          <stop offset="1" stopColor="var(--color-accent-pink)" />
        </linearGradient>
        <linearGradient id="features_adfree_grad1" x1="5.23729" y1="-8.63521" x2="31.7863" y2="-5.8767" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--color-accent-blue)" />
          <stop offset="0.498747" stopColor="var(--color-accent-peach)" />
          <stop offset="1" stopColor="var(--color-accent-pink)" />
        </linearGradient>
        <linearGradient id="features_adfree_grad2" x1="5.23729" y1="-8.63521" x2="31.7863" y2="-5.8767" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--color-accent-blue)" />
          <stop offset="0.498747" stopColor="var(--color-accent-peach)" />
          <stop offset="1" stopColor="var(--color-accent-pink)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function PenNibIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="33"
      height="32"
      viewBox="0 0 33 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M23.4473 2.83789C23.896 2.83795 24.3405 2.92595 24.755 3.09766C25.1177 3.24797 25.451 3.46045 25.7413 3.72363L25.8634 3.83887L28.6895 6.66797L28.8067 6.79102C29.3741 7.41774 29.6905 8.23459 29.6905 9.08398C29.6905 9.93338 29.3741 10.7502 28.8067 11.377L28.6895 11.5L25.004 15.1855C25.0013 15.2034 25.0004 15.2215 24.9972 15.2393L24.9434 15.4473L22.4034 23.0674C22.3248 23.3037 22.1906 23.518 22.0118 23.6914C21.8328 23.865 21.614 23.9922 21.3751 24.0635L5.80379 28.6924C5.53205 28.7731 5.24301 28.777 4.96883 28.7051C4.69479 28.6331 4.44513 28.4878 4.24813 28.2842C4.05112 28.0804 3.91347 27.8262 3.85067 27.5498C3.78791 27.2734 3.80298 26.9847 3.89266 26.7158L8.94832 11.5508L9.00887 11.3965C9.0778 11.2456 9.17076 11.1063 9.28426 10.9844C9.43574 10.8218 9.62091 10.6934 9.82625 10.6084L9.82723 10.6074L17.0098 7.65039L17.1163 7.61035C17.1801 7.58935 17.245 7.57199 17.3106 7.55957L21.0304 3.83887L21.1524 3.72363C21.4427 3.46045 21.776 3.24798 22.1388 3.09766C22.5533 2.92588 22.9986 2.8379 23.4473 2.83789ZM17.5821 9.03711L10.3985 11.9951L10.3975 11.9941C10.3917 11.9968 10.3863 12.0012 10.3819 12.0059C10.3771 12.011 10.3734 12.0177 10.3712 12.0244L5.83407 25.6338L12.5597 18.9082C12.5081 18.8156 12.4608 18.7204 12.42 18.6221C12.2818 18.2886 12.2102 17.9313 12.21 17.5703C12.21 17.2092 12.2809 16.8512 12.419 16.5176C12.5571 16.1839 12.7595 15.8804 13.0147 15.625C13.27 15.3696 13.5737 15.1666 13.9073 15.0283C14.2408 14.8901 14.599 14.8194 14.96 14.8193C15.3209 14.8193 15.6783 14.8903 16.0118 15.0283C16.3454 15.1664 16.649 15.3688 16.9044 15.624L17.087 15.8262C17.488 16.3154 17.7098 16.9303 17.71 17.5684C17.7102 18.2977 17.421 18.9978 16.9054 19.5137C16.3898 20.0294 15.6903 20.3191 14.961 20.3193C14.4871 20.3194 14.0258 20.1968 13.6192 19.9697L6.74129 26.8477L20.9464 22.626L20.9669 22.6143C20.9726 22.6087 20.9771 22.6014 20.9796 22.5938L23.5206 14.9736L23.5216 14.9463L23.5079 14.9219L17.6368 9.04785L17.6104 9.03418C17.6009 9.03239 17.5911 9.03344 17.5821 9.03711ZM14.96 16.3193C14.7959 16.3194 14.6331 16.3512 14.4815 16.4141C14.3299 16.4769 14.1923 16.5695 14.0763 16.6855C13.9603 16.8016 13.8675 16.9392 13.8048 17.0908C13.742 17.2424 13.71 17.4053 13.71 17.5693C13.7101 17.7335 13.7429 17.8962 13.8057 18.0479C13.8685 18.1994 13.9603 18.3371 14.0763 18.4531L14.168 18.5361C14.3905 18.7184 14.67 18.8193 14.96 18.8193C15.2916 18.8193 15.6104 18.6876 15.8448 18.4531C16.079 18.2187 16.21 17.9007 16.21 17.5693C16.21 17.2791 16.1094 16.9988 15.9268 16.7764L15.8438 16.6855C15.7278 16.5695 15.5902 16.4768 15.4386 16.4141C15.2869 16.3513 15.1242 16.3193 14.96 16.3193ZM23.4473 4.33789C23.1956 4.3379 22.9455 4.38704 22.713 4.4834C22.5384 4.55574 22.376 4.65396 22.2305 4.77344L22.0909 4.89941L18.8497 8.14062L24.3878 13.6807L27.629 10.4395L27.7559 10.2988C28.0355 9.95773 28.1905 9.52888 28.1905 9.08398C28.1905 8.63909 28.0355 8.21024 27.7559 7.86914L27.629 7.72852L24.8018 4.89941C24.624 4.72178 24.4129 4.57961 24.1807 4.4834C23.9483 4.38711 23.6989 4.33795 23.4473 4.33789Z"
        fill="url(#features_pen_grad0)"
      />
      <defs>
        <linearGradient id="features_pen_grad0" x1="7.03545" y1="-6.47648" x2="31.0023" y2="-3.99012" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--color-accent-blue)" />
          <stop offset="0.498747" stopColor="var(--color-accent-peach)" />
          <stop offset="1" stopColor="var(--color-accent-pink)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function MindfulHeartIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="33"
      height="32"
      viewBox="0 0 33 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M21 13.333C22.311 13.333 23.417 13.7833 24.3174 14.6836C25.2178 15.584 25.6679 16.6898 25.667 18C25.667 18.6666 25.5552 19.2775 25.333 19.833C25.1108 20.3885 24.7774 20.8886 24.333 21.333L16.333 29.333L8.33301 21.333C7.88875 20.8887 7.55517 20.3884 7.33301 19.833C7.11091 19.2776 7 18.6665 7 18C7.00002 16.6889 7.45016 15.583 8.35059 14.6826C9.25103 13.7822 10.3568 13.3321 11.667 13.333C12.3112 13.333 12.9055 13.4559 13.4502 13.7002C13.9951 13.9446 14.49 14.289 14.9336 14.7334L16.333 16.1338L17.7334 14.7334C18.1778 14.289 18.6729 13.9446 19.2178 13.7002C19.7626 13.4558 20.3566 13.333 21 13.333ZM21 16C20.7334 16 20.4948 16.039 20.2842 16.1172C20.0736 16.1954 19.8678 16.3342 19.667 16.5332L16.333 19.8672L13 16.5332C12.8668 16.4 12.6948 16.278 12.4844 16.167C12.2738 16.0559 12.0011 16 11.667 16C11.0893 16 10.6111 16.1998 10.2334 16.5996C9.85564 16.9996 9.66701 17.4667 9.66699 18C9.66699 18.2667 9.7219 18.5172 9.83301 18.751C9.94412 18.9847 10.0888 19.2013 10.2666 19.4004L16.333 25.5332L22.4004 19.4668C22.6002 19.2669 22.7502 19.039 22.8506 18.7832C22.951 18.5272 23.0009 18.2658 23 18C23 17.4667 22.8114 16.9996 22.4336 16.5996C22.0558 16.1997 21.5777 16 21 16Z"
        fill="url(#features_heart_grad0)"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.333 2.66699C17.6219 2.66699 18.7227 3.12209 19.6338 4.0332C20.5447 4.94419 20.9999 6.04435 21 7.33301C21 8.62188 20.5449 9.72269 19.6338 10.6338C18.7227 11.5449 17.6219 12 16.333 12C15.0443 11.9999 13.9442 11.5447 13.0332 10.6338C12.1221 9.72268 11.667 8.6219 11.667 7.33301C11.6671 6.04429 12.1222 4.94422 13.0332 4.0332C13.9442 3.1222 15.0443 2.66707 16.333 2.66699ZM16.333 5.33301C15.7758 5.33131 15.3036 5.52599 14.917 5.91699C14.5304 6.30801 14.3358 6.78029 14.333 7.33301C14.3303 7.88587 14.525 8.35899 14.917 8.75098C15.3089 9.1429 15.7811 9.33649 16.333 9.33301C16.8886 9.33301 17.3616 9.13942 17.751 8.75098C18.1403 8.36254 18.3339 7.88943 18.333 7.33301C18.332 6.77674 18.1384 6.30445 17.751 5.91699C17.3634 5.52947 16.8903 5.33479 16.333 5.33301Z"
        fill="url(#features_heart_grad1)"
      />
      <defs>
        <linearGradient id="features_heart_grad0" x1="9.32486" y1="-6.91611" x2="26.7073" y2="-5.65179" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--color-accent-blue)" />
          <stop offset="0.498747" stopColor="var(--color-accent-peach)" />
          <stop offset="1" stopColor="var(--color-accent-pink)" />
        </linearGradient>
        <linearGradient id="features_heart_grad1" x1="9.32486" y1="-6.91611" x2="26.7073" y2="-5.65179" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--color-accent-blue)" />
          <stop offset="0.498747" stopColor="var(--color-accent-peach)" />
          <stop offset="1" stopColor="var(--color-accent-pink)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function BoltIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M14.6671 19.3332L6.76712 18.3332C6.21157 18.2665 5.85023 17.9665 5.68312 17.4332C5.51601 16.8998 5.6329 16.4443 6.03379 16.0665L19.6671 2.99984C19.7782 2.88873 19.9116 2.80561 20.0671 2.7505C20.2227 2.69539 20.4338 2.66739 20.7005 2.6665C21.1449 2.6665 21.484 2.85539 21.7178 3.23317C21.9516 3.61095 21.9569 3.99984 21.7338 4.39984L17.3338 12.6665L25.2338 13.6665C25.7893 13.7332 26.1507 14.0332 26.3178 14.5665C26.4849 15.0998 26.368 15.5554 25.9671 15.9332L12.3338 28.9998C12.2227 29.1109 12.0893 29.1945 11.9338 29.2505C11.7782 29.3065 11.5671 29.3341 11.3005 29.3332C10.856 29.3332 10.5169 29.1443 10.2831 28.7665C10.0493 28.3887 10.044 27.9998 10.2671 27.5998L14.6671 19.3332ZM16.7338 21.0998L22.1005 15.9665L13.1338 14.8332L15.2338 10.9332L9.90046 16.0665L18.8338 17.1665L16.7338 21.0998Z"
        fill="url(#features_bolt_grad0)"
      />
      <defs>
        <linearGradient id="features_bolt_grad0" x1="8.19766" y1="-6.91684" x2="27.5254" y2="-5.35178" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--color-accent-blue)" />
          <stop offset="0.498747" stopColor="var(--color-accent-peach)" />
          <stop offset="1" stopColor="var(--color-accent-pink)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function CloudSyncIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="33"
      height="32"
      viewBox="0 0 33 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M15.3333 17.1335L14.1333 18.3002C13.8889 18.5446 13.5836 18.6668 13.2173 18.6668C12.8511 18.6668 12.5342 18.5335 12.2667 18.2668C12.0222 18.0224 11.9 17.7113 11.9 17.3335C11.9 16.9557 12.0222 16.6446 12.2667 16.4002L15.7333 12.9335C16 12.6668 16.3111 12.5335 16.6667 12.5335C17.0222 12.5335 17.3333 12.6668 17.6 12.9335L21.0667 16.4002C21.3111 16.6446 21.4387 16.9504 21.4493 17.3175C21.46 17.6846 21.3324 18.0011 21.0667 18.2668C20.8222 18.5113 20.5169 18.6393 20.1507 18.6508C19.7844 18.6624 19.4676 18.5455 19.2 18.3002L18 17.1335V24.0002H25.3333C26.2667 24.0002 27.0556 23.6779 27.7 23.0335C28.3444 22.3891 28.6667 21.6002 28.6667 20.6668C28.6667 19.7335 28.3444 18.9446 27.7 18.3002C27.0556 17.6557 26.2667 17.3335 25.3333 17.3335H23.3333V14.6668C23.3333 12.8224 22.6831 11.2499 21.3827 9.9495C20.0822 8.64905 18.5102 7.99927 16.6667 8.00016C14.8231 8.00105 13.2511 8.65127 11.9507 9.95083C10.6502 11.2504 10 12.8224 10 14.6668H9.33333C8.04444 14.6668 6.94444 15.1224 6.03333 16.0335C5.12222 16.9446 4.66667 18.0446 4.66667 19.3335C4.66667 20.6224 5.12222 21.7224 6.03333 22.6335C6.94444 23.5446 8.04444 24.0002 9.33333 24.0002H11.3333C11.7111 24.0002 12.028 24.1282 12.284 24.3842C12.54 24.6402 12.6676 24.9566 12.6667 25.3335C12.6658 25.7104 12.5378 26.0273 12.2827 26.2842C12.0276 26.5411 11.7111 26.6686 11.3333 26.6668H9.33333C7.31111 26.6668 5.58356 25.9668 4.15067 24.5668C2.71778 23.1668 2.00089 21.4557 2 19.4335C2 17.7002 2.52222 16.1557 3.56667 14.8002C4.61111 13.4446 5.97778 12.5779 7.66667 12.2002C8.22222 10.1557 9.33333 8.50016 11 7.2335C12.6667 5.96683 14.5556 5.3335 16.6667 5.3335C19.2667 5.3335 21.4724 6.23927 23.284 8.05083C25.0956 9.86239 26.0009 12.0677 26 14.6668C27.5333 14.8446 28.8058 15.5059 29.8173 16.6508C30.8289 17.7957 31.3342 19.1344 31.3333 20.6668C31.3333 22.3335 30.7502 23.7504 29.584 24.9175C28.4178 26.0846 27.0009 26.6677 25.3333 26.6668H18C17.2667 26.6668 16.6391 26.4059 16.1173 25.8842C15.5956 25.3624 15.3342 24.7344 15.3333 24.0002V17.1335Z"
        fill="url(#features_cloud_grad0)"
      />
      <defs>
        <linearGradient id="features_cloud_grad0" x1="5.65328" y1="-2.33318" x2="32.5634" y2="1.51137" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--color-accent-blue)" />
          <stop offset="0.498747" stopColor="var(--color-accent-peach)" />
          <stop offset="1" stopColor="var(--color-accent-pink)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function PhoneUpdateIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="33"
      height="32"
      viewBox="0 0 33 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M9.66667 30.6668C8.93333 30.6668 8.30578 30.4059 7.784 29.8842C7.26222 29.3624 7.00089 28.7344 7 28.0002V4.00016C7 3.26683 7.26133 2.63927 7.784 2.1175C8.30667 1.59572 8.93422 1.33438 9.66667 1.3335H23C23.7333 1.3335 24.3613 1.59483 24.884 2.1175C25.4067 2.64016 25.6676 3.26772 25.6667 4.00016V28.0002C25.6667 28.7335 25.4058 29.3615 24.884 29.8842C24.3622 30.4068 23.7342 30.6677 23 30.6668H9.66667ZM9.66667 26.6668V28.0002H23V26.6668H9.66667ZM9.66667 24.0002H23V8.00016H9.66667V24.0002ZM15 16.2002V12.0002C15 11.6224 15.128 11.3059 15.384 11.0508C15.64 10.7957 15.9564 10.6677 16.3333 10.6668C16.7102 10.6659 17.0271 10.7939 17.284 11.0508C17.5409 11.3077 17.6684 11.6242 17.6667 12.0002V16.2002L18.8667 15.0335C19.1111 14.7891 19.4169 14.6668 19.784 14.6668C20.1511 14.6668 20.4676 14.8002 20.7333 15.0668C20.9778 15.3113 21.1 15.6224 21.1 16.0002C21.1 16.3779 20.9778 16.6891 20.7333 16.9335L17.2667 20.4002C17 20.6668 16.6889 20.8002 16.3333 20.8002C15.9778 20.8002 15.6667 20.6668 15.4 20.4002L11.9333 16.9335C11.6889 16.6891 11.5613 16.3837 11.5507 16.0175C11.54 15.6513 11.6676 15.3344 11.9333 15.0668C12.1778 14.8224 12.4836 14.6944 12.8507 14.6828C13.2178 14.6713 13.5342 14.7882 13.8 15.0335L15 16.2002ZM9.66667 5.3335H23V4.00016H9.66667V5.3335Z"
        fill="url(#features_update_grad0)"
      />
      <defs>
        <linearGradient id="features_update_grad0" x1="9.32482" y1="-9.20817" x2="26.7229" y2="-8.05781" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--color-accent-blue)" />
          <stop offset="0.498747" stopColor="var(--color-accent-peach)" />
          <stop offset="1" stopColor="var(--color-accent-pink)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function FaqChevronIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M18 9L12 15L6 9"
        stroke="currentColor"
        strokeOpacity="0.8"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function PartnerLotusIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="50"
      height="50"
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M27.4585 39.9232C27.5021 35.4659 26.372 31.8411 24.9346 31.8271C23.497 31.8131 22.2964 35.4151 22.2529 39.8723C22.2092 44.3297 23.3393 47.9545 24.7767 47.9685C26.2143 47.9825 27.4149 44.3806 27.4585 39.9232Z" fill="var(--color-text-soft)" />
      <path d="M19.1215 38.9109C21.5681 35.1848 22.5774 31.5245 21.3757 30.7355C20.174 29.9464 17.2164 32.3274 14.7699 36.0535C12.3232 39.7796 11.314 43.4397 12.5156 44.2289C13.7173 45.0179 16.6748 42.637 19.1215 38.9109Z" fill="var(--color-text-soft)" />
      <path d="M12.6453 33.5649C16.7182 31.7533 19.5462 29.2199 18.9619 27.9064C18.3777 26.5929 14.6024 26.9967 10.5296 28.8084C6.45678 30.62 3.62876 33.1534 4.21302 34.4669C4.79726 35.7804 8.57255 35.3766 12.6453 33.5649Z" fill="var(--color-text-soft)" />
      <path d="M18.473 24.223C18.6918 22.8021 15.2975 21.1006 10.892 20.4225C6.48625 19.7443 2.73748 20.3465 2.51879 21.7673C2.3001 23.1882 5.69431 24.8896 10.1 25.5677C14.5056 26.2459 18.2544 25.6437 18.473 24.223Z" fill="var(--color-text-soft)" />
      <path d="M20.0548 20.8381C21.0068 19.761 19.0709 16.4948 15.7309 13.5429C12.3909 10.591 8.9115 9.07122 7.9595 10.1484C7.0075 11.2256 8.94339 14.4918 12.2835 17.4437C15.6235 20.3956 19.1029 21.9154 20.0548 20.8381Z" fill="var(--color-text-soft)" />
      <path d="M23.205 18.86C24.5882 18.4686 24.7257 14.6742 23.512 10.3851C22.2983 6.09598 20.193 2.93627 18.8098 3.3277C17.4265 3.71912 17.2891 7.51344 18.5028 11.8026C19.7164 16.0916 21.8217 19.2514 23.205 18.86Z" fill="var(--color-text-soft)" />
      <path d="M31.7588 11.9361C33.0568 7.67169 32.9943 3.87539 31.619 3.45677C30.2437 3.03814 28.0766 6.15571 26.7785 10.4201C25.4805 14.6844 25.5431 18.4807 26.9184 18.8993C28.2936 19.3179 30.4608 16.2004 31.7588 11.9361Z" fill="var(--color-text-soft)" />
      <path d="M37.8708 17.6981C41.268 14.812 43.2674 11.5843 42.3366 10.4887C41.4058 9.39316 37.8974 10.8447 34.5003 13.7306C31.1032 16.6167 29.1039 19.8445 30.0346 20.94C30.9654 22.0356 34.4738 20.5842 37.8708 17.6981Z" fill="var(--color-text-soft)" />
      <path d="M39.8918 25.8521C44.31 25.261 47.7371 23.6268 47.5464 22.2019C47.3559 20.7771 43.6197 20.1012 39.2015 20.6922C34.7833 21.2833 31.3562 22.9175 31.5468 24.3424C31.7375 25.7672 35.4736 26.4432 39.8918 25.8521Z" fill="var(--color-text-soft)" />
      <path d="M45.5913 34.8742C46.2013 33.5725 43.4239 30.9838 39.3875 29.0922C35.3513 27.2006 31.5847 26.7225 30.9747 28.0241C30.3646 29.3259 33.1421 31.9146 37.1784 33.8062C41.2147 35.6977 44.9813 36.1759 45.5913 34.8742Z" fill="var(--color-text-soft)" />
      <path d="M37.1011 44.4788C38.3181 43.7136 37.3812 40.0341 35.0086 36.2605C32.6359 32.4869 29.7258 30.0482 28.5089 30.8134C27.2919 31.5785 28.2288 35.258 30.6014 39.0316C32.9741 42.8052 35.8842 45.244 37.1011 44.4788Z" fill="var(--color-text-soft)" />
    </svg>
  )
}

export function PartnerStripesIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="65"
      height="28"
      viewBox="0 0 65 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#partner_stripes_clip)">
        <path d="M45.6602 0.875H63.707L48.1211 27.125H30.0742L45.6602 0.875Z" fill="var(--color-text-soft)" />
        <path d="M29.2539 0.875H42.3789L26.793 27.125H13.668L29.2539 0.875Z" fill="var(--color-text-soft)" />
        <path d="M16.1289 0.875H25.9727L10.3867 27.125H0.542969L16.1289 0.875Z" fill="var(--color-text-soft)" />
      </g>
      <defs>
        <clipPath id="partner_stripes_clip">
          <rect width="63.9844" height="26.25" fill="var(--color-text)" transform="translate(0.132812 0.875)" />
        </clipPath>
      </defs>
    </svg>
  )
}

export function PartnerCubeIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="73"
      height="41"
      viewBox="0 0 73 41"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#partner_cube_clip)">
        <path d="M24.529 12.3897L20.4911 25.87H9.2003L13.223 12.3897H24.529Z" fill="var(--color-text-soft)" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M72.3284 14.8088C72.3359 14.8644 72.3359 14.9206 72.3284 14.9762C72.3284 15.0066 72.0236 15.6 72.0236 15.6C72.0162 15.6453 72.0162 15.6916 72.0236 15.7369C72.0165 15.7669 72.0165 15.7982 72.0236 15.8282C72.0053 15.9213 71.9798 16.0129 71.9474 16.1021C71.9393 16.1268 71.9393 16.1535 71.9474 16.1782C71.9389 16.2285 71.9389 16.28 71.9474 16.3303L71.795 16.589V16.6802L71.5817 16.9541L71.4598 17.0454L71.1856 17.2584H71.0332C70.9321 17.3161 70.8247 17.3621 70.7132 17.3953H70.576C70.4037 17.4111 70.2303 17.4111 70.058 17.3953H68.0771C68.084 17.4916 68.084 17.5882 68.0771 17.6844C68.0845 17.7298 68.0845 17.776 68.0771 17.8214V17.9583C68.0847 18.0291 68.0847 18.1005 68.0771 18.1713V18.3539L61.906 38.9851C61.8747 39.0851 61.8339 39.1819 61.7841 39.2741C61.7375 39.3804 61.6813 39.4822 61.6165 39.5785L61.4946 39.7306L61.4185 39.8371C61.2351 40.0332 61.0248 40.2023 60.7937 40.3392C60.3743 40.5923 59.8969 40.7337 59.4071 40.75H37.8921C37.3749 40.752 36.8753 40.5623 36.4903 40.2175L35.4846 39.3502L35.3932 39.5176L35.2713 39.6697L35.1951 39.7762C35.0183 39.9793 34.8068 40.1493 34.5704 40.2783C34.1524 40.5347 33.6741 40.6764 33.1838 40.6891H11.7144C11.1835 40.686 10.6728 40.4853 10.2822 40.1262L1.16344 32.2681C1.11356 32.2317 1.06501 32.1936 1.01789 32.1537C0.720308 31.8963 0.506282 31.5561 0.403152 31.1768C0.300021 30.7974 0.312456 30.3959 0.438864 30.0236L7.20421 7.42967C7.3824 6.78953 7.80326 6.24382 8.37752 5.9082C8.79727 5.65787 9.27524 5.52151 9.76406 5.51262H31.0658C31.6295 5.50124 32.1757 5.70846 32.5895 6.09077L33.6409 6.98843C33.8432 6.56929 34.1602 6.21587 34.5551 5.96905C34.9635 5.70388 35.4394 5.56132 35.9265 5.55827H49.5029C49.7698 5.55643 50.0326 5.62462 50.2648 5.75604L49.9143 3.29126C49.8207 2.76388 49.9295 2.22065 50.2191 1.76978C50.4069 1.45411 50.6749 1.19358 50.996 1.01457C51.3171 0.835565 51.6798 0.74444 52.0475 0.750397H54.8512C55.3208 0.743775 55.7801 0.887771 56.1616 1.1612C56.5249 0.886114 56.9704 0.741378 57.4263 0.750397H60.23C60.5603 0.744183 60.8879 0.81204 61.1885 0.948963C61.4096 1.04969 61.612 1.1859 61.7879 1.35168L70.9418 9.225L71.1093 9.39237L71.2008 9.49888C71.5123 9.85665 71.7181 10.2939 71.795 10.7617L72.3284 14.6719C72.3355 14.7173 72.3355 14.7635 72.3284 14.8088ZM1.04835 32.1689L1.14136 32.2491C1.10853 32.2235 1.07477 32.1953 1.04835 32.1689ZM31.8524 7.52233C31.8279 7.41623 31.7714 7.32019 31.6905 7.24715C31.559 7.12182 31.3847 7.0511 31.2029 7.04935H9.74886C9.52767 7.0639 9.3133 7.13177 9.12413 7.24715C8.89816 7.3793 8.72973 7.5909 8.65178 7.84052L1.88643 30.4192C1.84916 30.5183 1.84228 30.6262 1.86671 30.7292C1.89114 30.8321 1.94575 30.9255 2.02356 30.9974C2.15436 31.1258 2.32794 31.2016 2.51116 31.2104H23.9652C24.1885 31.1951 24.4039 31.1217 24.59 30.9974C24.8187 30.8718 24.9926 30.6657 25.0776 30.4192L31.8277 7.84052C31.8683 7.73948 31.877 7.62843 31.8524 7.52233ZM52.437 7.67244C52.3341 7.62766 52.2426 7.5603 52.1694 7.47536C52.0301 7.33488 51.9393 7.15365 51.9104 6.95807L51.3466 2.94137C51.3009 2.81965 51.3466 2.68272 51.4533 2.46972C51.5102 2.38025 51.5891 2.30676 51.6824 2.25618C51.7757 2.2056 51.8804 2.1796 51.9866 2.18063H54.775C54.8871 2.17638 54.9988 2.19742 55.1017 2.2422C55.2046 2.28698 55.296 2.35434 55.3693 2.43928C55.4975 2.58381 55.5913 2.75547 55.6435 2.94137L56.192 6.95807C56.2078 7.04222 56.2065 7.12867 56.1882 7.2123C56.1699 7.29594 56.1349 7.37505 56.0854 7.44493C56.0284 7.53439 55.9496 7.60789 55.8563 7.65847C55.7629 7.70905 55.6583 7.73505 55.5521 7.73401H52.7637C52.6515 7.73827 52.5399 7.71722 52.437 7.67244ZM60.748 2.40885C60.8762 2.55337 60.97 2.72503 61.0223 2.91094L61.5708 6.92763C61.5905 7.01159 61.5912 7.09888 61.5727 7.18312C61.5542 7.26736 61.5172 7.34644 61.4642 7.41451C61.4108 7.50381 61.3348 7.5775 61.2438 7.62824C61.1529 7.67898 61.0503 7.70495 60.9461 7.70357H58.1424C58.0305 7.70572 57.9196 7.68372 57.817 7.63908C57.7144 7.59444 57.6227 7.52821 57.5482 7.44493C57.4143 7.30059 57.3245 7.12115 57.2891 6.92763L56.7254 2.91094C56.702 2.74381 56.7459 2.57426 56.8473 2.43928C56.8995 2.34891 56.9752 2.27431 57.0664 2.22342C57.1576 2.17253 57.2609 2.14723 57.3653 2.1502H60.169C60.2789 2.14601 60.3883 2.16717 60.4887 2.21202C60.5891 2.25688 60.6779 2.32422 60.748 2.40885ZM49.4419 7.01892L49.7162 8.99684V9.02727C49.7602 9.20872 49.8493 9.37616 49.9753 9.51413C50.0524 9.59314 50.1449 9.65553 50.2471 9.6974C50.3493 9.73927 50.459 9.75975 50.5695 9.75758H57.5329L51.3466 30.3888C51.268 30.6342 51.0992 30.8407 50.8742 30.9669C50.6865 31.0877 50.472 31.1608 50.2495 31.1799H28.7345C28.5556 31.1718 28.3866 31.0956 28.2621 30.9669C28.1927 30.8897 28.1461 30.7949 28.1272 30.6928C28.1084 30.5908 28.1182 30.4856 28.1555 30.3888L29.2983 26.6155C29.3673 26.3701 29.5247 26.1588 29.7402 26.0221C29.9175 25.9076 30.1232 25.8444 30.3344 25.8396H46.7145L50.7524 12.3593H34.3266C34.1504 12.3524 33.9827 12.2821 33.8542 12.1615C33.7823 12.0856 33.7351 11.9898 33.7187 11.8866C33.7024 11.7834 33.7178 11.6776 33.7628 11.5833L34.8904 7.81009C34.9167 7.68515 34.9698 7.56741 35.046 7.46496C35.1223 7.36252 35.22 7.27782 35.3322 7.21671C35.509 7.09891 35.7143 7.0306 35.9265 7.01892H49.4419Z"
          fill="var(--color-text-soft)"
        />
      </g>
      <defs>
        <clipPath id="partner_cube_clip">
          <rect width="72" height="40" fill="var(--color-text)" transform="translate(0.333984 0.75)" />
        </clipPath>
      </defs>
    </svg>
  )
}

export function PartnerMonogramIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="44"
      height="37"
      viewBox="0 0 44 37"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#partner_monogram_clip)">
        <path
          d="M19.409 0.405273L42.6853 23.5874V36.0326H31.8231V28.0613L14.9171 11.2236H11.4053V36.0326H0.542969V0.405273H19.409ZM31.8231 12.7691V0.405273H42.6853V12.7691H31.8231Z"
          fill="var(--color-text-soft)"
        />
      </g>
      <defs>
        <clipPath id="partner_monogram_clip">
          <rect width="42.9148" height="36.3125" fill="var(--color-text)" transform="translate(0.542969 0.0625)" />
        </clipPath>
      </defs>
    </svg>
  )
}

export function PartnerSparkIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="47"
      height="48"
      viewBox="0 0 47 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#partner_spark_clip)">
        <path d="M46.8418 25.9741H38.4804C31.1766 25.9741 25.2559 31.895 25.2559 39.1987V47.5601C36.7833 46.7053 45.987 37.5016 46.8418 25.9741Z" fill="var(--color-text-soft)" />
        <path d="M21.7452 47.5601V39.1987C21.7452 31.895 15.8243 25.9741 8.52059 25.9741H0.15918C1.0139 37.5016 10.2177 46.7053 21.7452 47.5601Z" fill="var(--color-text-soft)" />
        <path d="M46.8418 22.4629C45.987 10.9354 36.7833 1.73167 25.2559 0.876953V9.23836C25.2559 16.5421 31.1766 22.4629 38.4804 22.4629H46.8418Z" fill="var(--color-text-soft)" />
        <path d="M21.7452 0.876953C10.2177 1.73167 1.0139 10.9354 0.15918 22.4629H8.52059C15.8243 22.4629 21.7452 16.5421 21.7452 9.23836V0.876953Z" fill="var(--color-text-soft)" />
        <path d="M15.9902 24.2187C19.2349 22.5975 21.8792 19.9532 23.5004 16.7085C25.1216 19.9532 27.7658 22.5975 31.0106 24.2187C27.7658 25.8399 25.1216 28.4842 23.5004 31.7289C21.8792 28.4842 19.2349 25.8399 15.9902 24.2187Z" fill="var(--color-text-soft)" />
      </g>
      <defs>
        <clipPath id="partner_spark_clip">
          <rect width="46.8125" height="46.8125" fill="var(--color-text)" transform="translate(0.09375 0.8125)" />
        </clipPath>
      </defs>
    </svg>
  )
}

export function PartnerIpsumIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="112"
      height="28"
      viewBox="0 0 112 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#partner_ipsum_clip)">
        <path fillRule="evenodd" clipRule="evenodd" d="M6.86909 2.51562V27.125H0.296875V2.51562H6.86909Z" fill="var(--color-text-soft)" />
        <path fillRule="evenodd" clipRule="evenodd" d="M10.1553 2.51562H24.1213C28.6584 2.51562 32.3365 6.18829 32.3365 10.7187C32.3365 15.2492 28.6584 18.9219 24.1213 18.9219H16.7275V27.125H10.1553V2.51562ZM16.7275 12.3594H24.1213C25.0287 12.3594 25.7643 11.6248 25.7643 10.7187C25.7643 9.81266 25.0287 9.07812 24.1213 9.07812H16.7275V12.3594Z" fill="var(--color-text-soft)" />
        <path fillRule="evenodd" clipRule="evenodd" d="M56.9824 2.51562V15.2305C56.9824 18.1753 59.3731 20.5625 62.3223 20.5625C65.2715 20.5625 67.6623 18.1753 67.6623 15.2305V2.51562H74.2347V15.2305C74.2347 21.7997 68.9013 27.125 62.3223 27.125C55.7434 27.125 50.4102 21.7997 50.4102 15.2305V2.51562H56.9824Z" fill="var(--color-text-soft)" />
        <path fillRule="evenodd" clipRule="evenodd" d="M34.8007 14C34.8007 7.65734 39.9501 2.51562 46.3021 2.51562H47.9452V9.07812H46.3021C43.5798 9.07812 41.3729 11.2817 41.3729 14V14.8203C41.3729 21.616 35.8558 27.125 29.05 27.125H28.2285V20.5625H29.05C32.2261 20.5625 34.8007 17.9916 34.8007 14.8203V14Z" fill="var(--color-text-soft)" />
        <path d="M111.204 3.33594C111.204 4.69508 110.1 5.79688 108.739 5.79688C107.378 5.79688 106.274 4.69508 106.274 3.33594C106.274 1.9768 107.378 0.875 108.739 0.875C110.1 0.875 111.204 1.9768 111.204 3.33594Z" fill="var(--color-text-soft)" />
        <path d="M81.2909 27.125L84.4272 14.0119L86.7588 21.9008C88.1487 26.606 94.8235 26.606 96.2141 21.9008L98.5451 14.0119L101.681 27.125H108.438L103.507 6.50531C102.334 1.60177 95.4141 1.42022 93.9848 6.25555L91.4864 14.7109L88.9874 6.25556C87.5588 1.42024 80.638 1.60175 79.4652 6.5053L74.5342 27.125H81.2909Z" fill="var(--color-text-soft)" />
      </g>
      <defs>
        <clipPath id="partner_ipsum_clip">
          <rect width="110.906" height="26.25" fill="var(--color-text)" transform="translate(0.296875 0.875)" />
        </clipPath>
      </defs>
    </svg>
  )
}

export function PricingCheckIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="16"
      height="12"
      viewBox="0 0 16 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M5.55006 9.15L14.0251 0.675C14.2251 0.475 14.4584 0.375 14.7251 0.375C14.9917 0.375 15.2251 0.475 15.4251 0.675C15.6251 0.875 15.7251 1.11267 15.7251 1.388C15.7251 1.66333 15.6251 1.90067 15.4251 2.1L6.25006 11.3C6.05006 11.5 5.81673 11.6 5.55006 11.6C5.28339 11.6 5.05006 11.5 4.85006 11.3L0.550058 7C0.350058 6.8 0.254058 6.56267 0.262058 6.288C0.270058 6.01333 0.374391 5.77567 0.575058 5.575C0.775725 5.37433 1.01339 5.27433 1.28806 5.275C1.56272 5.27567 1.80006 5.37567 2.00006 5.575L5.55006 9.15Z"
        fill="var(--color-pricing-check)"
      />
    </svg>
  )
}

export function PricingCrossIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="16"
      height="12"
      viewBox="0 0 16 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M10.875 1.125L1.125 10.875M1.125 1.125L10.875 10.875"
        stroke="var(--color-pricing-cross)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function CommunityIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="25"
      height="22"
      viewBox="0 0 25 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12.5 0C11.4391 0 10.4217 0.421427 9.67157 1.17157C8.92143 1.92172 8.5 2.93913 8.5 4C8.5 5.06087 8.92143 6.07828 9.67157 6.82843C10.4217 7.57857 11.4391 8 12.5 8C13.5609 8 14.5783 7.57857 15.3284 6.82843C16.0786 6.07828 16.5 5.06087 16.5 4C16.5 2.93913 16.0786 1.92172 15.3284 1.17157C14.5783 0.421427 13.5609 0 12.5 0ZM0.5 6.5C0.5 6.04037 0.59053 5.58525 0.766422 5.16061C0.942313 4.73597 1.20012 4.35013 1.52513 4.02513C1.85013 3.70012 2.23597 3.44231 2.66061 3.26642C3.08525 3.09053 3.54037 3 4 3C4.45963 3 4.91475 3.09053 5.33939 3.26642C5.76403 3.44231 6.14987 3.70012 6.47487 4.02513C6.79988 4.35013 7.05769 4.73597 7.23358 5.16061C7.40947 5.58525 7.5 6.04037 7.5 6.5C7.5 7.42826 7.13125 8.3185 6.47487 8.97487C5.8185 9.63125 4.92826 10 4 10C3.07174 10 2.1815 9.63125 1.52513 8.97487C0.868749 8.3185 0.5 7.42826 0.5 6.5ZM21 3C20.5404 3 20.0852 3.09053 19.6606 3.26642C19.236 3.44231 18.8501 3.70012 18.5251 4.02513C18.2001 4.35013 17.9423 4.73597 17.7664 5.16061C17.5905 5.58525 17.5 6.04037 17.5 6.5C17.5 6.95963 17.5905 7.41475 17.7664 7.83939C17.9423 8.26403 18.2001 8.64987 18.5251 8.97487C18.8501 9.29988 19.236 9.55769 19.6606 9.73358C20.0852 9.90947 20.5404 10 21 10C21.9283 10 22.8185 9.63125 23.4749 8.97487C24.1313 8.3185 24.5 7.42826 24.5 6.5C24.5 5.57174 24.1313 4.6815 23.4749 4.02513C22.8185 3.36875 21.9283 3 21 3ZM9.25 10C8.78587 10 8.34075 10.1844 8.01256 10.5126C7.68437 10.8408 7.5 11.2859 7.5 11.75V17C7.5 18.3261 8.02678 19.5979 8.96447 20.5355C9.90215 21.4732 11.1739 22 12.5 22C13.8261 22 15.0979 21.4732 16.0355 20.5355C16.9732 19.5979 17.5 18.3261 17.5 17V11.75C17.5 11.2859 17.3156 10.8408 16.9874 10.5126C16.6592 10.1844 16.2141 10 15.75 10H9.25ZM6.5 11.752L1.797 13.012C1.57498 13.0715 1.36686 13.1742 1.18453 13.3142C1.00221 13.4541 0.849237 13.6287 0.734365 13.8278C0.619494 14.0269 0.544972 14.2466 0.515054 14.4745C0.485135 14.7024 0.500408 14.934 0.56 15.156L1.401 18.295C1.59336 19.0135 1.9436 19.68 2.4262 20.246C2.90879 20.812 3.51159 21.2632 4.19066 21.5667C4.86973 21.8703 5.60796 22.0184 6.35155 22.0005C7.09514 21.9825 7.82537 21.7989 8.489 21.463C7.86293 20.9002 7.36229 20.2121 7.01962 19.4431C6.67694 18.6742 6.4999 17.8418 6.5 17V11.752ZM16.512 21.462C16.8153 21.6153 17.1373 21.7383 17.478 21.831C18.1123 22.001 18.7738 22.0443 19.4249 21.9586C20.0759 21.8729 20.7037 21.6598 21.2724 21.3314C21.8411 21.0031 22.3395 20.5659 22.7392 20.0449C23.1389 19.5239 23.4321 18.9293 23.602 18.295L24.443 15.155C24.563 14.7068 24.5002 14.2292 24.2682 13.8274C24.0362 13.4255 23.6542 13.1322 23.206 13.012L18.5 11.752V17C18.5001 17.8416 18.3231 18.6737 17.9806 19.4425C17.6381 20.2112 17.1378 20.8993 16.512 21.462Z"
        fill="url(#glowingly_community_grad)"
      />
      <defs>
        <linearGradient
          id="glowingly_community_grad"
          x1="3.48937"
          y1="-7.90695"
          x2="25.6735"
          y2="-5.39236"
          gradientUnits="userSpaceOnUse"
        >
          <stop style={{ stopColor: 'var(--color-accent-blue)' }} />
          <stop offset="0.498747" style={{ stopColor: 'var(--color-accent-peach)' }} />
          <stop offset="1" style={{ stopColor: 'var(--color-accent-pink)' }} />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function XSocialIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="24"
      height="22"
      viewBox="0 0 24 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M18.9 0.124512H22.5806L14.5406 9.33708L24 21.8754H16.5943L10.7897 14.2725L4.15543 21.8754H0.471429L9.07029 12.0182L0 0.126226H7.59429L12.8331 7.07423L18.9 0.124512ZM17.6057 19.6674H19.6457L6.48 2.21765H4.29257L17.6057 19.6674Z"
        fill="var(--color-heading-accent)"
      />
    </svg>
  )
}

export function LinkedInSocialIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M16 0C16.5304 0 17.0391 0.210714 17.4142 0.585786C17.7893 0.960859 18 1.46957 18 2V16C18 16.5304 17.7893 17.0391 17.4142 17.4142C17.0391 17.7893 16.5304 18 16 18H2C1.46957 18 0.960859 17.7893 0.585786 17.4142C0.210714 17.0391 0 16.5304 0 16V2C0 1.46957 0.210714 0.960859 0.585786 0.585786C0.960859 0.210714 1.46957 0 2 0H16ZM15.5 15.5V10.2C15.5 9.33539 15.1565 8.5062 14.5452 7.89483C13.9338 7.28346 13.1046 6.94 12.24 6.94C11.39 6.94 10.4 7.46 9.92 8.24V7.13H7.13V15.5H9.92V10.57C9.92 9.8 10.54 9.17 11.31 9.17C11.6813 9.17 12.0374 9.3175 12.2999 9.58005C12.5625 9.8426 12.71 10.1987 12.71 10.57V15.5H15.5ZM3.88 5.56C4.32556 5.56 4.75288 5.383 5.06794 5.06794C5.383 4.75288 5.56 4.32556 5.56 3.88C5.56 2.95 4.81 2.19 3.88 2.19C3.43178 2.19 3.00193 2.36805 2.68499 2.68499C2.36805 3.00193 2.19 3.43178 2.19 3.88C2.19 4.81 2.95 5.56 3.88 5.56ZM5.27 15.5V7.13H2.5V15.5H5.27Z"
        fill="var(--color-heading-accent)"
      />
    </svg>
  )
}

export function FacebookSocialIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20 10C20 4.48 15.52 0 10 0C4.48 0 0 4.48 0 10C0 14.84 3.44 18.87 8 19.8V13H6V10H8V7.5C8 5.57 9.57 4 11.5 4H14V7H12C11.45 7 11 7.45 11 8V10H14V13H11V19.95C16.05 19.45 20 15.19 20 10Z"
        fill="var(--color-heading-accent)"
      />
    </svg>
  )
}

export function DiscordSocialIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="22"
      height="16"
      viewBox="0 0 22 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M18.2701 1.33C16.9401 0.71 15.5001 0.26 14.0001 0C13.9737 0.000375705 13.9486 0.0111588 13.9301 0.0300002C13.7501 0.36 13.5401 0.79 13.4001 1.12C11.8091 0.880151 10.1911 0.880151 8.60012 1.12C8.46012 0.78 8.25012 0.36 8.06012 0.0300002C8.05012 0.0100002 8.02012 0 7.99012 0C6.49012 0.26 5.06012 0.71 3.72012 1.33C3.71012 1.33 3.70012 1.34 3.69012 1.35C0.970117 5.42 0.220117 9.38 0.590117 13.3C0.590117 13.32 0.600117 13.34 0.620117 13.35C2.42012 14.67 4.15012 15.47 5.86012 16C5.89012 16.01 5.92012 16 5.93012 15.98C6.33012 15.43 6.69012 14.85 7.00012 14.24C7.02012 14.2 7.00012 14.16 6.96012 14.15C6.39012 13.93 5.85012 13.67 5.32012 13.37C5.28012 13.35 5.28012 13.29 5.31012 13.26C5.42012 13.18 5.53012 13.09 5.64012 13.01C5.66012 12.99 5.69012 12.99 5.71012 13C9.15012 14.57 12.8601 14.57 16.2601 13C16.2801 12.99 16.3101 12.99 16.3301 13.01C16.4401 13.1 16.5501 13.18 16.6601 13.27C16.7001 13.3 16.7001 13.36 16.6501 13.38C16.1301 13.69 15.5801 13.94 15.0101 14.16C14.9701 14.17 14.9601 14.22 14.9701 14.25C15.2901 14.86 15.6501 15.44 16.0401 15.99C16.0701 16 16.1001 16.01 16.1301 16C17.8501 15.47 19.5801 14.67 21.3801 13.35C21.4001 13.34 21.4101 13.32 21.4101 13.3C21.8501 8.77 20.6801 4.84 18.3101 1.35C18.3001 1.34 18.2901 1.33 18.2701 1.33ZM7.52012 10.91C6.49012 10.91 5.63012 9.96 5.63012 8.79C5.63012 7.62 6.47012 6.67 7.52012 6.67C8.58012 6.67 9.42012 7.63 9.41012 8.79C9.41012 9.96 8.57012 10.91 7.52012 10.91ZM14.4901 10.91C13.4601 10.91 12.6001 9.96 12.6001 8.79C12.6001 7.62 13.4401 6.67 14.4901 6.67C15.5501 6.67 16.3901 7.63 16.3801 8.79C16.3801 9.96 15.5501 10.91 14.4901 10.91Z"
        fill="var(--color-heading-accent)"
      />
    </svg>
  )
}

export function SupportPhoneIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M16.23 12.2598L13.69 11.9698C13.3914 11.9347 13.0886 11.9678 12.8046 12.0665C12.5206 12.1652 12.2626 12.327 12.05 12.5398L10.21 14.3798C7.37144 12.9357 5.0641 10.6284 3.62004 7.78977L5.47004 5.93977C5.90004 5.50977 6.11004 4.90977 6.04004 4.29977L5.75004 1.77977C5.69356 1.29186 5.45951 0.841791 5.0925 0.515361C4.7255 0.188932 4.25121 0.00896555 3.76004 0.0097683H2.03004C0.900041 0.0097683 -0.0399593 0.949768 0.0300407 2.07977C0.560041 10.6198 7.39004 17.4398 15.92 17.9698C17.05 18.0398 17.99 17.0998 17.99 15.9698V14.2398C18 13.2298 17.24 12.3798 16.23 12.2598Z"
        fill="var(--color-text)"
      />
    </svg>
  )
}

export function SupportMailIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M15.25 0.75H4.75C3.49022 0.75 2.28204 1.25045 1.39124 2.14124C0.500445 3.03204 0 4.24022 0 5.5V14.5C0 15.1238 0.122862 15.7415 0.361572 16.3177C0.600282 16.894 0.950164 17.4177 1.39124 17.8588C2.28204 18.7496 3.49022 19.25 4.75 19.25H15.25C16.509 19.2474 17.7156 18.7461 18.6058 17.8558C19.4961 16.9656 19.9974 15.759 20 14.5V5.5C19.9974 4.24103 19.4961 3.03439 18.6058 2.14416C17.7156 1.25394 16.509 0.752642 15.25 0.75ZM11.6 9.07C11.108 9.35059 10.5514 9.49815 9.985 9.49815C9.41861 9.49815 8.862 9.35059 8.37 9.07L1.52 5.14C1.60857 4.3453 1.98701 3.61115 2.58292 3.07797C3.17883 2.54478 3.95038 2.25 4.75 2.25H15.25C16.049 2.25219 16.8194 2.54773 17.4148 3.0805C18.0103 3.61327 18.3893 4.34616 18.48 5.14L11.6 9.07Z"
        fill="var(--color-text)"
      />
    </svg>
  )
}


