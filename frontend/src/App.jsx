
import { useState } from 'react';
import axios from 'axios';
import './App.css';
import Auth from './Auth';

import {
  LayoutDashboard,
  FileText,
  Target,
  BriefcaseBusiness,
  Settings,
  Bell,
  UploadCloud,
  Sparkles,
  ArrowRight,
  Loader2,
  CheckCircle2,
  Download,
  X,
  LogOut
} from 'lucide-react';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem('access_token')
  );

  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_email');

    setIsLoggedIn(false);
    setFile(null);
    setJobDescription('');
    setResult(null);
    setError('');
  };

  // File selection
  const handleFileChange = (selectedFile) => {
    if (!selectedFile) return;

    const validFile = /\.(pdf|docx)$/i.test(selectedFile.name);

    if (!validFile) {
      setError('Please select a PDF or DOCX file.');
      return;
    }

    setFile(selectedFile);
    setError('');
  };

  // Analyze resume
  const handleAnalyze = async () => {
    if (!file || !jobDescription.trim()) {
      setError('Please upload your resume and enter a job description.');
      return;
    }

    const token = localStorage.getItem('access_token');

    if (!token) {
      setError('Your session has expired. Please log in again.');
      handleLogout();
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('job_description', jobDescription);

    try {
      const response = await axios.post(
        'http://127.0.0.1:8000/match-job',
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setResult(response.data);

    } catch (err) {
      if (err.response?.status === 401) {
        setError('Your session has expired. Please log in again.');
        handleLogout();
      } else {
        setError(
          err.response?.data?.detail ||
          'Analysis failed. Please try again.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // Download PDF report
  const handleDownloadReport = async () => {
    if (!result?.report) {
      setError('Please analyze your resume first.');
      return;
    }

    const token = localStorage.getItem('access_token');

    if (!token) {
      setError('Your session has expired. Please log in again.');
      handleLogout();
      return;
    }

    setDownloading(true);
    setError('');

    try {
      const response = await axios.post(
        'http://127.0.0.1:8000/download-report',
        result.report,
        {
          responseType: 'blob',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const url = window.URL.createObjectURL(
        new Blob([response.data], { type: 'application/pdf' })
      );

      const link = document.createElement('a');
      link.href = url;
      link.download = 'resume_analysis_report.pdf';

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);

    } catch (err) {
      setError('Failed to download PDF report.');
    } finally {
      setDownloading(false);
    }
  };

  // Show login/register page if user is not logged in
  if (!isLoggedIn) {
    return <Auth onLogin={() => setIsLoggedIn(true)} />;
  }

  const match = result?.job_match;

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>ResumeAI</h2>

        <nav>
          <p><LayoutDashboard size={18} /> Dashboard</p>
          <p><FileText size={18} /> My Resume</p>
          <p><Target size={18} /> Job Matching</p>
          <p><BriefcaseBusiness size={18} /> Careers</p>
          <p><Settings size={18} /> Settings</p>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Top Bar */}
        <header className="topbar">
          <h2>AI Resume Analyzer</h2>

          <div className="topbar-actions">
            <Bell size={20} />

            <button
              className="logout-button"
              onClick={handleLogout}
              title="Logout"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {/* Hero */}
        <section className="hero">
          <div>
            <h1>Build Your Career with AI</h1>
            <p>Analyze your resume and discover your job match.</p>
          </div>

          <Sparkles size={45} />
        </section>

        {/* Resume Upload */}
        <section className="upload-card">

          <h2>Upload Your Resume</h2>
          <p>Upload your resume and let AI analyze your skills.</p>

          <label htmlFor="resume-upload" className="upload-area">
            <div className="upload-icon">
              <UploadCloud size={36} />
            </div>

            <h3>Choose Your Resume</h3>
            <p>Click here to browse your files</p>
            <span>Supported formats: PDF and DOCX</span>

            <input
              id="resume-upload"
              type="file"
              accept=".pdf,.docx"
              hidden
              onChange={(e) => handleFileChange(e.target.files[0])}
            />
          </label>

          {/* Selected File */}
          {file && (
            <div className="selected-file">
              <FileText size={23} />

              <div className="selected-file-info">
                <strong>{file.name}</strong>
                <span>{(file.size / 1024).toFixed(1)} KB</span>
              </div>

              <CheckCircle2 size={21} className="file-success" />

              <button
                type="button"
                className="remove-file"
                onClick={() => setFile(null)}
                aria-label="Remove selected file"
              >
                <X size={18} />
              </button>
            </div>
          )}

          {/* Job Description */}
          <h3>Job Description</h3>

          <textarea
            placeholder="Paste the job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />

          {/* Analyze Button */}
          <button
            className="analyze-button"
            onClick={handleAnalyze}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 size={18} />
                Analyzing Resume...
              </>
            ) : (
              <>
                Analyze Resume
                <ArrowRight size={18} />
              </>
            )}
          </button>

          {error && <p className="error-message">{error}</p>}

        </section>

        {/* Analysis Results */}
        {result && match && (
          <section className="results-panel">

            <h2>Analysis Results</h2>

            {/* Match Score */}
            <div className="score-container">

              <div
                className="score-circle"
                style={{
                  background: `conic-gradient(#8058ed ${match.match_percentage}%, #eeeaf8 0)`
                }}
              >
                <div className="score-inner">
                  <h2>{match.match_percentage}%</h2>
                  <span>Job Match</span>
                </div>
              </div>

              <div className="score-description">
                <h3>Your Resume Match Score</h3>
                <p>
                  Your resume matches {match.match_percentage}%
                  of the required job skills.
                </p>
              </div>

            </div>

            {/* Matched Skills */}
            <h3>Matched Skills</h3>

            <p>
              {match.matched_skills?.join(', ') || 'None'}
            </p>

            {/* Missing Skills */}
            <h3>Skill Gap Analysis</h3>

            <div className="skill-gap-list">

              {match.missing_skills?.length > 0 ? (
                match.missing_skills.map((skill, index) => (
                  <div className="skill-gap-item" key={index}>
                    <div>
                      <strong>{skill}</strong>
                      <span>Recommended to learn</span>
                    </div>

                    <span className="priority-badge">
                      {index < 2 ? 'High Priority' : 'Medium Priority'}
                    </span>
                  </div>
                ))
              ) : (
                <p>Great! No missing skills detected.</p>
              )}

            </div>

            {/* Recommendations */}
            <h3>Recommendations</h3>

            <div className="recommendation-list">
              {result.recommendations?.map((item, index) => (
                <div className="recommendation-item" key={index}>
                  <strong>{item.skill}</strong>
                  <p>{item.recommendation}</p>
                </div>
              ))}
            </div>

            {/* Learning Roadmap */}
            <h3>Learning Roadmap</h3>

            <div className="roadmap-container">
              {Object.entries(result.learning_roadmap || {}).map(
                ([skill, steps]) => (
                  <div className="roadmap-card" key={skill}>
                    <h4>{skill}</h4>

                    <ol>
                      {steps.map((step, index) => (
                        <li key={index}>{step}</li>
                      ))}
                    </ol>
                  </div>
                )
              )}
            </div>

            {/* PDF Report */}
            <div className="download-card">
              <div className="download-info">
                <div className="download-icon">
                  <FileText size={27} />
                </div>

                <div>
                  <h3>Download Your Report</h3>
                  <p>Your complete resume analysis in PDF format.</p>
                </div>
              </div>

              <button
                className="download-button"
                onClick={handleDownloadReport}
                disabled={downloading}
              >
                {downloading ? (
                  <>
                    <Loader2 size={19} />
                    Generating PDF...
                  </>
                ) : (
                  <>
                    <Download size={19} />
                    Download PDF
                  </>
                )}
              </button>
            </div>

          </section>
        )}

      </main>
    </div>
  );
}

export default App;
