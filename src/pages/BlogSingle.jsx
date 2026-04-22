import React from 'react';
import { Link } from 'react-router-dom';

const BlogSingle = () => {
    return (
        <>
            <section className="hero-wrap js-fullheight" style={{ backgroundImage: 'url(images/bg_1.jpg)', height: '500px', backgroundPosition: 'center center' }} data-stellar-background-ratio="0.5">
                <div className="overlay"></div>
                <div className="container">
                    <div className="row no-gutters slider-text js-fullheight align-items-end justify-content-center" style={{ height: '500px' }}>
                        <div className="col-md-12 ftco-animate pb-5 mb-3 text-center">
                            <h1 className="mb-3 bread">Blog Single Post</h1>
                            <p className="breadcrumbs">
                                <span className="mr-2"><Link to="/">Home <i className="ion-ios-arrow-forward"></i></Link></span>
                                <span className="mr-2"><a href="#">Blog <i className="ion-ios-arrow-forward"></i></a></span>
                                <span>Blog Single <i className="ion-ios-arrow-forward"></i></span>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="ftco-section">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 ftco-animate">
                            <h2 className="mb-3">It is a long established fact a reader be distracted</h2>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reiciendis, eius mollitia suscipit, quisquam doloremque distinctio perferendis et doloribus unde architecto optio laboriosam porro adipisci sapiente officiis nemo accusamus ad praesentium? Esse minima nisi et. Dolore perferendis, enim praesentium omnis, iste doloremque quia officia optio deserunt molestiae voluptates soluta architecto tempora.</p>
                            <p>
                                <img src="images/image_3.jpg" alt="" className="img-fluid" />
                            </p>
                            <p>Molestiae cupiditate inventore animi, maxime sapiente optio, illo est nemo veritatis repellat sunt doloribus nesciunt! Minima laborum magni reiciendis qui voluptate quisquam voluptatem soluta illo eum ullam incidunt rem assumenda eveniet eaque sequi deleniti tenetur dolore amet fugit perspiciatis ipsa, odit. Nesciunt dolor minima esse vero ut ea, repudiandae suscipit!</p>
                            <h2 className="mb-3 mt-5">#2. Creative WordPress Themes</h2>
                            <p>Temporibus ad error suscipit exercitationem hic molestiae totam obcaecati rerum, eius aut, in. Exercitationem atque quidem tempora maiores ex architecto voluptatum aut officia doloremque. Error dolore voluptas, omnis molestias odio dignissimos culpa ex earum nisi consequatur quos odit quasi repellat qui officiis reiciendis incidunt hic non? Debitis commodi aut, adipisci.</p>
                            <p>
                                <img src="images/image_4.jpg" alt="" className="img-fluid" />
                            </p>
                            <p>Quisquam esse aliquam fuga distinctio, quidem delectus veritatis reiciendis. Nihil explicabo quod, est eos ipsum. Unde aut non tenetur tempore, nisi culpa voluptate maiores officiis quis vel ab consectetur suscipit veritatis nulla quos quia aspernatur perferendis, libero sint. Error, velit, porro. Deserunt minus, quibusdam iste enim veniam, modi rem maiores.</p>

                            <div className="tag-widget post-tag-container mb-5 mt-5">
                                <div className="tagcloud">
                                    <a href="#" className="tag-cloud-link">Life</a>
                                    <a href="#" className="tag-cloud-link">Sport</a>
                                    <a href="#" className="tag-cloud-link">Tech</a>
                                    <a href="#" className="tag-cloud-link">Travel</a>
                                </div>
                            </div>

                            <div className="about-author d-flex p-4 bg-dark">
                                <div className="bio mr-5">
                                    <img src="images/person_1.jpg" alt="Image placeholder" className="img-fluid mb-4" />
                                </div>
                                <div className="desc">
                                    <h3>George Washington</h3>
                                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus itaque, autem necessitatibus voluptate quod mollitia delectus aut, sunt placeat nam vero culpa sapiente consectetur similique, inventore eos fugit cupiditate numquam!</p>
                                </div>
                            </div>

                            <div className="pt-5 mt-5">
                                <h3 className="mb-5">6 Comments</h3>
                                <ul className="comment-list">
                                    <li className="comment">
                                        <div className="vcard bio">
                                            <img src="images/person_1.jpg" alt="Image placeholder" />
                                        </div>
                                        <div className="comment-body">
                                            <h3>John Doe</h3>
                                            <div className="meta">June 20, 2019 at 2:21pm</div>
                                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur quidem laborum necessitatibus, ipsam impedit vitae autem, eum officia, fugiat saepe enim sapiente iste iure! Quam voluptas earum impedit necessitatibus, nihil?</p>
                                            <p><a href="#" className="reply">Reply</a></p>
                                        </div>
                                    </li>
                                </ul>
                            </div>

                        </div>
                        <div className="col-lg-4 sidebar ftco-animate">
                            <div className="sidebar-box">
                                <form action="#" className="search-form">
                                    <div className="form-group">
                                        <span className="icon icon-search"></span>
                                        <input type="text" className="form-control" placeholder="Type a keyword and hit enter" />
                                    </div>
                                </form>
                            </div>
                            <div className="sidebar-box ftco-animate">
                                <h3 className="heading-sidebar">Categories</h3>
                                <ul className="categories">
                                    <li><a href="#">Interior Design <span>(12)</span></a></li>
                                    <li><a href="#">Exterior Design <span>(22)</span></a></li>
                                    <li><a href="#">Industrial Design <span>(37)</span></a></li>
                                    <li><a href="#">Landscape Design <span>(42)</span></a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default BlogSingle;
