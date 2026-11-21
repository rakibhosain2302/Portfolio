import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import AuroraText from "../GradientText/AuroraText";

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

const CounterUpManual = ({
    end,
    duration = 2000,
    suffix = "+",
    label,
    icon: Icon,
    color = "#6366f1",
    variants,
    className = "",
}) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    // Start counting only when the card is actually visible
    const isInView = useInView(ref, { once: true, amount: 0.5 });

    useEffect(() => {
        if (!isInView) return;

        let startTime = null;
        let rafId;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;

            const percentage = Math.min((timestamp - startTime) / duration, 1);
            setCount(Math.round(easeOutCubic(percentage) * end));

            if (percentage < 1) {
                rafId = requestAnimationFrame(animate);
            }
        };

        // small delay so the count starts after the card has floated in
        const timer = setTimeout(() => {
            rafId = requestAnimationFrame(animate);
        }, 350);

        return () => {
            clearTimeout(timer);
            cancelAnimationFrame(rafId);
        };
    }, [isInView, end, duration]);

    return (
        <motion.div
            ref={ref}
            className={`stat-box p-4 stats-card text-center ${className}`.trim()}
            style={{ "--stat-color": color }}
            variants={variants}
            whileHover={{ y: -6, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
        >
            {Icon && (
                <span className="stat-icon" aria-hidden="true">
                    <Icon size={22} />
                </span>
            )}
            <h2>
                <AuroraText>{count}{suffix}</AuroraText>
            </h2>
            <p className="text-white mb-0">{label}</p>
            <motion.span
                className="stat-bar"
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: duration / 1000, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
            />
        </motion.div>
    );
};

export default CounterUpManual;
