import React from 'react';

const BlogSection = () => {
    const blogs = [
        { image: 'images/image_1.jpg', title: 'Why Lead Generation is Key for Business Growth', date: 'June 21, 2019' },
        { image: 'images/image_2.jpg', title: 'Why Lead Generation is Key for Business Growth', date: 'June 21, 2019' },
        { image: 'images/image_3.jpg', title: 'Why Lead Generation is Key for Business Growth', date: 'June 21, 2019' },
    ];

    return (
        <section className="ftco-section" id="blog-section">
            <div className="container">
                <div className="row justify-content-center mb-5 pb-5">
                    <div className="col-md-7 heading-section text-center" data-aos="fade-up">
                        <h1 className="big big-2">Blog</h1>
                        <h2 className="mb-4">Our Blog</h2>
                        <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
                    </div>
                </div>
                <div className="row d-flex">
                    {blogs.map((blog, index) => (
                        <div className="col-md-4 d-flex" data-aos="fade-up" data-aos-delay={index * 100} key={index}>
                            <div className="blog-entry justify-content-end">
                                <a href="single.html" className="block-20" style={{ backgroundImage: `url(${blog.image})` }}>
                                </a>
                                <div className="text mt-3 float-right d-block">
                                    <div className="d-flex align-items-center mb-3 meta">
                                        <p className="mb-0">
                                            <span className="mr-2">{blog.date}</span>
                                            <a href="#" className="mr-2">Admin</a>
                                            <a href="#" className="meta-chat"><span className="icon-chat"></span> 3</a>
                                        </p>
                                    </div>
                                    <h3 className="heading"><a href="single.html">{blog.title}</a></h3>
                                    <p>A small river named Duden flows by their place and supplies it with the necessary regelialia.</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BlogSection;
