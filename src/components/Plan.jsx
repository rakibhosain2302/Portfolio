import { SiCountingworkspro } from "react-icons/si";
import { motion } from "framer-motion";

import AuroraText from "./GradientText/AuroraText";

const steps = [
    {
        number: "01",
        title: "Project Discussion",
        desc: "We discuss your project idea, requirements, design preferences, and the technologies needed for development."
    },
    {
        number: "02",
        title: "Planning & Setup",
        desc: "I plan the project structure, choose the right tech stack like Laravel or React.js, and prepare the development workflow."
    },
    {
        number: "03",
        title: "Development Process",
        desc: "I build the website or application step by step using clean code with regular updates and responsive design implementation."
    },
    {
        number: "04",
        title: "Testing & Deployment",
        desc: "After complete testing, bug fixing, and optimization, I deploy the project and ensure everything runs smoothly."
    }
];

const MyProcess = () => {
    return (
        <section className="py-5 text-center text-light">
            <div className="container">
                <h5 className="header-title mt-5 mb-4"><SiCountingworkspro className="me-2 pop-up-icon" size={18} loading="lazy" />How It Work</h5>
                <h1 className="head-text">My <AuroraText>Workflow</AuroraText></h1>
                <p className="mb-5 text-center m-plan-text p-text">
                    Every project goes through a smooth and transparent process 
                    <br />
                    from planning and design to development and final delivery.
                </p>
                <div className="row">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            className="col-md-12 col-lg-3 col-12 mb-4 plan-pad"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <div className="p-3 custom-card h-100">
                                <h3 className="text-start"><AuroraText>{step.number}</AuroraText></h3>
                                <h5 className="text-start">{step.title}</h5>
                                <p style={{ textAlign: "justify", fontSize:"16px" }} className="text-white p-text">{step.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MyProcess;
