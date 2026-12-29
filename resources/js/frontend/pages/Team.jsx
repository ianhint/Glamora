
import FrontendLayout from '../layouts/FrontendLayout';

const teamMembers = [
    {
        name: 'Sarah Ahmed',
        position: 'Salon Manager',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600',
    },
    {
        name: 'Nusrat Jahan',
        position: 'Senior Hair Stylist',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600',
    },
    {
        name: 'Ayesha Rahman',
        position: 'Professional Makeup Artist',
        image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600',
    },
    {
        name: 'Maria Islam',
        position: 'Skincare Specialist',
        image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600',
    },
];

export default function Team() {
    return (
        <FrontendLayout>
            <section className="glamora-team-banner">
                <div className="container text-center">
                    <span>MEET OUR PROFESSIONALS</span>
                    <h1>Our Beauty Experts</h1>
                    <p>
                        Passionate people dedicated to your beauty and care.
                    </p>
                </div>
            </section>

            <section className="glamora-team-section">
                <div className="container">
                    <div className="text-center mb-5">
                        <span className="glamora-section-subtitle">
                            OUR PROFESSIONAL TEAM
                        </span>

                        <h2 className="glamora-section-title">
                            Meet The Glamora Team
                        </h2>

                        <p className="text-muted">
                            Our experienced professionals are here to make
                            your beauty experience special.
                        </p>
                    </div>

                    <div className="row g-4">
                        {teamMembers.map((member) => (
                            <div
                                className="col-sm-6 col-lg-3"
                                key={member.name}
                            >
                                <div className="glamora-team-card">
                                    <div className="glamora-team-image">
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                        />
                                    </div>

                                    <div className="glamora-team-info">
                                        <h5>{member.name}</h5>
                                        <p>{member.position}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </FrontendLayout>
    );
}
