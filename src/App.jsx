export default function App() {
  return (
    <div className="bg-gray-100">

     {/* Hero Section */}
<section className="bg-blue-900 text-white text-center py-20">


  <h1 className="text-6xl font-bold mt-6">
    ADHEENA P
  </h1>

  <h2 className="text-3xl mt-4">
    AI Engineer | Data Analyst | Python Developer
  </h2>

  <p className="mt-6 text-lg max-w-3xl mx-auto">
    Artificial Intelligence postgraduate specializing in Machine
    Learning, NLP and Data Analytics.
  </p>

  <a
    href="/Adheena_P.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block mt-8 bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200"
  >
    Download Resume
  </a>

</section>
      

      {/* About */}
      <section className="p-10">
        <h1 className="text-4xl font-bold text-center">
          About Me
        </h1>

        <p className="mt-6 text-center max-w-4xl mx-auto text-lg">
          I am currently pursuing MSc Artificial Intelligence and have a
          strong interest in Machine Learning, Deep Learning, NLP and Data
          Analytics. I enjoy building AI solutions that solve real-world
          problems.
        </p>
      </section>

      {/* Skills */}
      <section className="bg-white p-10">
        <h1 className="text-4xl font-bold text-center">
          Skills
        </h1>

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <div className="shadow-lg p-6 rounded-xl">
            <h2 className="text-2xl font-bold mb-4">
              Programming
            </h2>

            <ul className="space-y-2">
              <li>Python</li>
              <li>SQL</li>
              <li>Java</li>
              <li>R</li>
            </ul>
          </div>

          <div className="shadow-lg p-6 rounded-xl">
            <h2 className="text-2xl font-bold mb-4">
              Machine Learning
            </h2>

            <ul className="space-y-2">
              <li>TensorFlow</li>
              <li>PyTorch</li>
              <li>Scikit-Learn</li>
              <li>NLP</li>
            </ul>
          </div>

          <div className="shadow-lg p-6 rounded-xl">
            <h2 className="text-2xl font-bold mb-4">
              Data Analytics
            </h2>

            <ul className="space-y-2">
              <li>Pandas</li>
              <li>NumPy</li>
              <li>Power BI</li>
              <li>Tableau</li>
            </ul>
          </div>

        </div>
      </section>

      {/* Projects */}
      <section className="p-10">

        <h1 className="text-4xl font-bold text-center">
          Projects
        </h1>

        <div className="grid md:grid-cols-2 gap-6 mt-10">

          {/* MoodTrend AI */}
          <div className="bg-white shadow-lg rounded-xl p-6">
            <h2 className="text-2xl font-bold">
              MoodTrend AI
            </h2>

            <p className="mt-3">
              Emotion detection and trend analysis using NLP and
              Transformers.
            </p>

            <a
              href="https://github.com/Adheenap/Mood-Trend-AI"
              target="_blank"
              className="inline-block mt-4 bg-blue-900 text-white px-4 py-2 rounded"
            >
              View Project
            </a>
          </div>

          {/* Smart Energy */}
          <div className="bg-white shadow-lg rounded-xl p-6">
            <h2 className="text-2xl font-bold">
              Smart Energy Consumption
            </h2>

            <p className="mt-3">
              Machine learning based energy consumption analysis and
              forecasting.
            </p>

            <a
              href="https://github.com/mailech/SmartEnergy-Consumption"
              target="_blank"
              className="inline-block mt-4 bg-blue-900 text-white px-4 py-2 rounded"
            >
              View Project
            </a>
          </div>

          {/* Explainable AI */}
          <div className="bg-white shadow-lg rounded-xl p-6">
            <h2 className="text-2xl font-bold">
              Explainable AI
            </h2>

            <p className="mt-3">
              Interpretable machine learning techniques and model
              explainability.
            </p>

            <a
              href="https://github.com/Adheenap/Explainable-ai"
              target="_blank"
              className="inline-block mt-4 bg-blue-900 text-white px-4 py-2 rounded"
            >
              View Project
            </a>
          </div>

          {/* CNN */}
          <div className="bg-white shadow-lg rounded-xl p-6">
            <h2 className="text-2xl font-bold">
              CNN Image Classification
            </h2>

            <p className="mt-3">
              Deep learning image classification model using CNN.
            </p>

            <a
              href="https://github.com/Adheenap/CNN"
              target="_blank"
              className="inline-block mt-4 bg-blue-900 text-white px-4 py-2 rounded"
            >
              View Project
            </a>
          </div>

          {/* Crop Prediction */}
          <div className="bg-white shadow-lg rounded-xl p-6">
            <h2 className="text-2xl font-bold">
              Crop Prediction
            </h2>

            <p className="mt-3">
              AI-based crop recommendation system using machine learning.
            </p>

            <a
              href="https://github.com/Adheenap/crop_prediction"
              target="_blank"
              className="inline-block mt-4 bg-blue-900 text-white px-4 py-2 rounded"
            >
              View Project
            </a>
          </div>

        </div>

      </section>

      {/* Contact */}
<section className="bg-blue-900 text-white p-10 text-center">

  <h1 className="text-4xl font-bold">
    Contact
  </h1>

  <div className="mt-8 space-y-4 text-lg">

    <p>
      📧 Email :
      <a
        href="mailto:padheena377@gmail.com"
        className="text-blue-200 hover:text-white ml-2 underline"
      >
        padheena377@gmail.com
      </a>
    </p>

    <p>
      💻 GitHub :
      <a
        href="https://github.com/Adheenap"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-200 hover:text-white ml-2 underline"
      >
        github.com/Adheenap
      </a>
    </p>

    <p>
      🔗 LinkedIn :
      <a
        href="https://www.linkedin.com/in/adheena-p-94b128286"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-200 hover:text-white ml-2 underline"
      >
        linkedin.com/in/adheena-p-94b128286
      </a>
    </p>

  </div>

</section>

    </div>
  );
}