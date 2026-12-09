interface IconProps {
    className?: string;
}

export function UniformityIcon({ className = "size-11" }: IconProps) {
    return (
        <svg
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
        >
            <rect
                x="2"
                y="2"
                width="44"
                height="44"
                rx="8"
                fill="var(--nat-green-soft)"
            />
            <circle
                cx="24"
                cy="20"
                r="10"
                fill="var(--nat-surface)"
                stroke="var(--nat-green)"
                strokeWidth="2"
            />
            <path
                d="M19 28.5L17 40L24 36L31 40L29 28.5"
                fill="var(--nat-accent-soft)"
                stroke="var(--nat-accent)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M24 14.5L25.6 17.8L29.2 18.3L26.6 20.8L27.2 24.4L24 22.7L20.8 24.4L21.4 20.8L18.8 18.3L22.4 17.8L24 14.5Z"
                fill="var(--nat-accent)"
            />
        </svg>
    );
}

export function HorticultureIcon({ className = "size-11" }: IconProps) {
    return (
        <svg
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
        >
            <rect
                x="2"
                y="2"
                width="44"
                height="44"
                rx="8"
                fill="var(--nat-accent-soft)"
            />
            <path
                d="M12 36C14.5 32.5 19 30.5 24 30.5C29 30.5 33.5 32.5 36 36"
                fill="var(--nat-accent)"
                fillOpacity="0.22"
                stroke="var(--nat-accent)"
                strokeWidth="2"
                strokeLinecap="round"
            />
            <path
                d="M24 34V18"
                stroke="var(--nat-green)"
                strokeWidth="2.25"
                strokeLinecap="round"
            />
            <path
                d="M24 24C24 17.5 18.5 13 12 13.5C12.5 20 17.5 24 24 24Z"
                fill="var(--nat-green-soft)"
                stroke="var(--nat-green)"
                strokeWidth="2"
                strokeLinejoin="round"
            />
            <path
                d="M24 20C24 14.5 29 10.5 35.5 11C35 17 30 20.5 24 20Z"
                fill="var(--nat-green)"
                stroke="var(--nat-green-deep)"
                strokeWidth="2"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function LogisticsIcon({ className = "size-11" }: IconProps) {
    return (
        <svg
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            aria-hidden="true"
        >
            <rect
                x="2"
                y="2"
                width="44"
                height="44"
                rx="8"
                fill="var(--nat-green-soft)"
            />
            <rect
                x="9"
                y="16"
                width="19"
                height="15"
                rx="2"
                fill="var(--nat-surface)"
                stroke="var(--nat-green)"
                strokeWidth="2"
            />
            <path
                d="M28 20H34.5L39 25.5V31H28V20Z"
                fill="var(--nat-accent-soft)"
                stroke="var(--nat-accent)"
                strokeWidth="2"
                strokeLinejoin="round"
            />
            <path
                d="M15 24C15 21 17 19 18.5 19C20 19 22 21 22 24C22 25.5 20.5 26.5 18.5 26.5C16.5 26.5 15 25.5 15 24Z"
                fill="var(--nat-green)"
            />
            <circle
                cx="16"
                cy="33"
                r="3.25"
                fill="var(--nat-dark)"
                stroke="var(--nat-surface)"
                strokeWidth="1.5"
            />
            <circle
                cx="33.5"
                cy="33"
                r="3.25"
                fill="var(--nat-dark)"
                stroke="var(--nat-surface)"
                strokeWidth="1.5"
            />
        </svg>
    );
}
