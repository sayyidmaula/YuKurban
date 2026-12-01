export default function ApplicationLogo({ className = '', ...props }) {
    return (
        <img
            {...props}
            src="/icons/logo.png"
            alt="YuKurban"
            className={`object-contain rounded-xl ${className}`}
        />
    );
}
