const Legal = () => {
    // Use path or just fixed routes for Privacy/Terms. logic can be simpler.
    // Actually router will likely render this component for both /privacy and /terms if I use a shared route or props.
    // I'll check the path prop if I pass it, or check window.location.
    // Simpler: I'll accept a "type" prop or just determine title from URL.

    // For simplicity in this demo, I'll just check the current URL path
    const isTerms = window.location.pathname.includes('terms');
    const title = isTerms ? "Terms of Service" : "Privacy Policy";

    return (
        <section className="pt-32 pb-24 bg-white min-h-screen">
            <div className="container mx-auto px-6 max-w-4xl">
                <h1 className="text-4xl md:text-6xl font-black text-black uppercase tracking-tighter mb-8">{title}</h1>
                <div className="prose prose-lg text-gray-600 font-medium">
                    <p>Last Updated: October 2025</p>
                    <h3>1. Introduction</h3>
                    <p>
                        Welcome to Lofty Brands. By accessing our website and services, you agree to likely legal text that would go here.
                        We are committed to bold strategies and even bolder transparency.
                    </p>
                    <h3>2. {isTerms ? "Usage Agreements" : "Data Collection"}</h3>
                    <p>
                        {isTerms
                            ? "Our strategic frameworks are proprietary. Don't steal our growth hacks."
                            : "We collect minimal data to optimize your experience. We do not sell your data to third parties."
                        }
                    </p>
                    <h3>3. Contact Us</h3>
                    <p>
                        If you have legal questions, reach out to legal@loftybrands.agency.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Legal;
