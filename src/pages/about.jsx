function About(){
    return <>
    
     <div className="min-h-screen bg-gray-100 text-gray-800 px-6 py-12">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-gray-600 mb-4">
          About Our Users Portfolio
        </h1>
        <p className="text-lg text-gray-600">
          This platform showcases the registered users of our system along with
          their creative work, technical skills, and project contributions. It's
          a space where talent meets technology.
        </p>
      </div>

      <div className="max-w-5xl mx-auto mt-16 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-2xl font-semibold text-violet-600 mb-2">Our Mission</h2>
          <p>
            We aim to provide a platform that celebrates user achievements by
            displaying their portfolios in an organized, beautiful, and accessible
            way.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-gray-600 mb-2">Technologies Used</h2>
          <ul className="list-disc list-inside space-y-1 text-cyan-500">
            <li>React.js</li>
            <li>Tailwind CSS</li>
            <li>FakeStore API / Custom APIs</li>
            <li>Responsive Web Design</li>
          </ul>
        </div>
      </div>

      <div className="max-w-5xl mx-auto mt-16 text-center">
        <h2 className="text-3xl font-bold text-gray-600 mb-6">Why Choose This Platform?</h2>
        <div className="grid md:grid-cols-3 gap-8 text-left">
          <div className="bg-white shadow p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-cyan-600 mb-2">User-Focused</h3>
            <p>
              Every user gets a space to show their skills and gain visibility
              across the platform.
            </p>
          </div>
          <div className="bg-white shadow p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-cyan-600 mb-2">Modern Design</h3>
            <p>
              We use cutting-edge web technologies to deliver clean, mobile-friendly
              experiences.
            </p>
          </div>
          <div className="bg-white shadow p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-cyan-600 mb-2">Easy Integration</h3>
            <p>
              The system is scalable, allowing you to integrate external APIs,
              authentication, and dynamic user data.
            </p>
          </div>
        </div>
      </div>
    </div>
  
    </>
}
export default About