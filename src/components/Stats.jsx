import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const StatItem = ({ end, label }) => {
    const { ref, InView } = useInView({
        triggerOnce: true,
        threshold: 0.5,
    });

    return (
        <div className="col-md d-flex justify-content-center counter-wrap" data-aos="fade-up" ref={ref}>
            <div className="block-18">
                <div className="text">
                    <strong className="number">
                        {InView ? <CountUp end={end} duration={3} /> : '0'}
                    </strong>
                    <span>{label}</span>
                </div>
            </div>
        </div>
    );
};

const Stats = () => {
    return (
        <section className="ftco-section ftco-no-pt ftco-no-pb ftco-counter img" id="section-counter">
            <div className="container">
                <div className="row d-md-flex align-items-center">
                    <StatItem end={100} label="Awards" />
                    <StatItem end={1200} label="Complete Projects" />
                    <StatItem end={1200} label="Happy Customers" />
                    <StatItem end={500} label="Cups of coffee" />
                </div>
            </div>
        </section>
    );
};

export default Stats;
