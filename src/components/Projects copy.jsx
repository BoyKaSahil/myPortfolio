import React, { useState } from 'react';

const Projects = () => {
    return (
        <section className="ftco-section ftco-project" id="projects-section">
            <div className="container">
                <div className="row justify-content-center pb-5">
                    <div className="col-md-12 heading-section text-center" data-aos="fade-up">
                        <h1 className="big big-2">Projects</h1>
                        <h2 className="mb-4">Our Projects</h2>
                        <p>
                            Showcasing real-world projects spanning SaaS platforms, e-commerce systems, real-time applications, and cloud-integrated solutions built with robust backend architecture.
                        </p>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-4">
                        <div className="project img ftco-animate d-flex justify-content-center align-items-center" style={{ backgroundImage: 'url(/images/project-1.png)' }} data-aos="fade-up">
                            <div className="overlay"></div>
                            <div className="text text-center p-4">
                                <h3><a href="#">Bamigbe | Car Rental & Delivery Platform</a></h3>
                                <span>Built Node.js + PostgreSQL APIs and React admin panel. Added real-time tracking with Socket.io.</span>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-8">
                        <div className="project img ftco-animate d-flex justify-content-center align-items-center" style={{ backgroundImage: 'url(/images/project-2.png)' }} data-aos="fade-up">
                            <div className="overlay"></div>
                            <div className="text text-center p-4">
                                <h3><a href="#">Chowtrux | Food Truck Platform</a></h3>
                                <span>Developed Laravel + MySQL APIs. Managed roles, trucks, and locations; integrated Authorize.net.</span>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-8">
                        <div className="project img ftco-animate d-flex justify-content-center align-items-center" style={{ backgroundImage: 'url(/images/project-3.png)' }} data-aos="fade-up">
                            <div className="overlay"></div>
                            <div className="text text-center p-4">
                                <h3><a href="#">250 POS | E-commerce Platform</a></h3>
                                <span>Created Laravel APIs, admin & vendor panels. Multi-store shopping with Mobile money+card payments.</span>
                            </div>
                        </div>

                        <div className="project img ftco-animate d-flex justify-content-center align-items-center" style={{ backgroundImage: 'url(/images/project-4.png)' }} data-aos="fade-up">
                            <div className="overlay"></div>
                            <div className="text text-center p-4">
                                <h3><a href="#">AOR</a></h3>
                                <span>Socket.io integrations for real-time applications and chat systems.</span>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="row">
                            <div className="col-md-12">
                                <div className="project img ftco-animate d-flex justify-content-center align-items-center" style={{ backgroundImage: 'url(/images/project-5.png)' }} data-aos="fade-up">
                                    <div className="overlay"></div>
                                    <div className="text text-center p-4">
                                        <h3><a href="#">WinWin</a></h3>
                                        <span>Web Development, Application Development and AI</span>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className="project img ftco-animate d-flex justify-content-center align-items-center" style={{ backgroundImage: 'url(/images/project-6.png)' }} data-aos="fade-up">
                                    <div className="overlay"></div>
                                    <div className="text text-center p-4">
                                        <h3><a href="#">Heimlu | Real Estate Platform</a></h3>
                                        <span>Built Node.js + PostgreSQL APIs and React admin panel. Added metro railway line and more filters with Socket.io.</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;
