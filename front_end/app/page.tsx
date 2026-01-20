"use client"
import { useState } from 'react';

interface FormData {
  Name: string;
  Role: string;
  Intent: string[];
  Experience: number;
  Skills: string[];
  Topic: string;
  CTA: string;
}

interface GeneratedPost {
  Title: string;
  Body: string;
  Hashtags: string[];
}

interface IntentOption {
  value: string;
  icon: string;
  label: string;
}

export default function PostBot() {
  const [step, setStep] = useState<'form' | 'preview'>('form');
  const [isDark, setIsDark] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState<FormData>({
    Name: '',
    Role: '',
    Intent: [],
    Experience: 0,
    Skills: [],
    Topic: '',
    CTA: ''
  });
  const [generatedPost, setGeneratedPost] = useState<GeneratedPost | null>(null);
  const [skillInput, setSkillInput] = useState<string>('');

  const intentOptions: IntentOption[] = [
    { value: 'Reach', icon: '📢', label: 'Increase Reach' },
    { value: 'Engagement', icon: '💬', label: 'Drive Engagement' },
    { value: 'Thought Leadership', icon: '💡', label: 'Thought Leadership' },
    { value: 'Job Search', icon: '🔍', label: 'Job Search' },
    { value: 'Networking', icon: '🤝', label: 'Networking' },
    { value: 'Share Knowledge', icon: '📚', label: 'Share Knowledge' }
  ];

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const toggleIntent = (intent: string) => {
    const currentIntents = formData.Intent;
    if (currentIntents.includes(intent)) {
      handleInputChange('Intent', currentIntents.filter(i => i !== intent));
    } else {
      handleInputChange('Intent', [...currentIntents, intent]);
    }
  };

  const addSkill = () => {
    if (skillInput.trim() && !formData.Skills.includes(skillInput.trim())) {
      handleInputChange('Skills', [...formData.Skills, skillInput.trim()]);
      setSkillInput('');
    }
  };

  const removeSkill = (skill: string) => {
    handleInputChange('Skills', formData.Skills.filter(s => s !== skill));
  };

  const handleGeneratePost = async () => {
    setLoading(true);
    setGeneratedPost(null); // Clear previous data
    
    try {
      const payload: any = {
        Name: formData.Name,
        Role: formData.Role,
        Intent: formData.Intent,
        Experience: parseInt(formData.Experience.toString()),
        Skills: formData.Skills,
      };

      if (formData.Topic) payload.Topic = formData.Topic;
      if (formData.CTA) payload.CTA = formData.CTA;

      const response = await fetch('http://127.0.0.1:8000', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: GeneratedPost = await response.json();
      console.log('API Response:', data);
      
      // Validate response has required fields
      if (data && data.Title && data.Body) {
        setGeneratedPost(data);
        setStep('preview');
      } else {
        throw new Error('Invalid API response structure');
      }
    } catch (error) {
      console.error('Error generating post:', error);
      alert('Failed to generate post. Please check your API connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyToClipboard = () => {
    if (generatedPost) {
      const hashtags = (generatedPost.Hashtags || []).map(t => `#${t}`).join(' ');
      const text = `${generatedPost.Title}\n\n${generatedPost.Body}\n\n${hashtags}`;
      navigator.clipboard.writeText(text);
    }
  };

  const canGenerate = formData.Name && formData.Role && formData.Intent.length > 0 && formData.Skills.length > 0;

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900' : 'bg-gradient-to-br from-blue-50 via-white to-indigo-50'}`}>
      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className={`p-8 rounded-2xl shadow-2xl ${isDark ? 'bg-slate-800' : 'bg-white'}`}>
            <div className="flex flex-col items-center gap-4">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-indigo-600"></div>
              <p className={`font-semibold text-lg ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                Generating Your Post...
              </p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Please wait while our AI crafts your content
              </p>
            </div>
          </div>
        </div>
      )}
      
      <div className="max-w-4xl mx-auto p-6">
        
        {/* Header */}
        <div className={`flex items-center justify-between p-6 rounded-2xl shadow-xl backdrop-blur-sm mb-8 transition-all duration-300 ${isDark ? 'bg-slate-800/90 border border-blue-500/30' : 'bg-white/90 border border-blue-200'}`}>
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center shadow-lg ${isDark ? 'bg-gradient-to-br from-blue-600 to-indigo-600' : 'bg-gradient-to-br from-blue-500 to-indigo-500'}`}>
              <span className="text-3xl">🤖</span>
            </div>
            <div>
              <h1 className={`text-3xl font-bold bg-gradient-to-r ${isDark ? 'from-blue-400 to-indigo-400' : 'from-blue-600 to-indigo-600'} bg-clip-text text-transparent`}>
                Post_Bot
              </h1>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                AI-Powered LinkedIn Post Generator
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsDark(!isDark)}
            className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 ${isDark ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-blue-500/50' : 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:shadow-lg hover:shadow-blue-400/50'}`}
          >
            {isDark ? '☀️' : '🌙'}
          </button>
        </div>

        {/* Form */}
        {step === 'form' && (
          <div className={`p-8 rounded-2xl shadow-xl backdrop-blur-sm transition-all duration-300 ${isDark ? 'bg-slate-800/90 border border-blue-500/30' : 'bg-white/90 border border-blue-200'}`}>
            <div className="space-y-6">
              
              {/* Name and Role */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className={`block text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    LinkedIn Username *
                  </label>
                  <input
                    type="text"
                    value={formData.Name}
                    onChange={(e) => handleInputChange('Name', e.target.value)}
                    placeholder="Enter your name"
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 ${
                      isDark
                        ? 'bg-slate-700/50 border-blue-500/30 text-white placeholder-gray-500 focus:border-blue-500 focus:bg-slate-700'
                        : 'bg-white border-blue-200 text-gray-900 placeholder-gray-400 focus:border-blue-400 focus:bg-blue-50'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500/50`}
                  />
                </div>
                <div className="space-y-2">
                  <label className={`block text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    Professional Role *
                  </label>
                  <input
                    type="text"
                    value={formData.Role}
                    onChange={(e) => handleInputChange('Role', e.target.value)}
                    placeholder="e.g., Full Stack Developer"
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 ${
                      isDark
                        ? 'bg-slate-700/50 border-blue-500/30 text-white placeholder-gray-500 focus:border-blue-500 focus:bg-slate-700'
                        : 'bg-white border-blue-200 text-gray-900 placeholder-gray-400 focus:border-blue-400 focus:bg-blue-50'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500/50`}
                  />
                </div>
              </div>

              {/* Intent Selection */}
              <div className="space-y-3">
                <label className={`block text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Post Intent * <span className="text-xs font-normal">(Select one or more)</span>
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {intentOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => toggleIntent(option.value)}
                      className={`p-4 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                        formData.Intent.includes(option.value)
                          ? isDark
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30'
                            : 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg shadow-blue-400/30'
                          : isDark
                          ? 'bg-slate-700/50 text-gray-300 hover:bg-slate-700 border border-blue-500/20'
                          : 'bg-white text-gray-700 hover:bg-blue-50 border border-blue-200'
                      }`}
                    >
                      <div className="text-2xl mb-1">{option.icon}</div>
                      <div className="text-xs font-medium">{option.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div className="space-y-2">
                <label className={`block text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Years of Experience *
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.Experience}
                  onChange={(e) => handleInputChange('Experience', e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 ${
                    isDark
                      ? 'bg-slate-700/50 border-blue-500/30 text-white placeholder-gray-500 focus:border-blue-500 focus:bg-slate-700'
                      : 'bg-white border-blue-200 text-gray-900 placeholder-gray-400 focus:border-blue-400 focus:bg-blue-50'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500/50`}
                />
              </div>

              {/* Skills */}
              <div className="space-y-3">
                <label className={`block text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Skills * <span className="text-xs font-normal">(Press Enter to add)</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                    placeholder="e.g., React, Node.js"
                    className={`flex-1 px-4 py-3 rounded-xl border-2 transition-all duration-300 ${
                      isDark
                        ? 'bg-slate-700/50 border-blue-500/30 text-white placeholder-gray-500 focus:border-blue-500 focus:bg-slate-700'
                        : 'bg-white border-blue-200 text-gray-900 placeholder-gray-400 focus:border-blue-400 focus:bg-blue-50'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500/50`}
                  />
                  <button
                    onClick={addSkill}
                    className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${isDark ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-blue-500 text-white hover:bg-blue-600'}`}
                  >
                    Add
                  </button>
                </div>
                {formData.Skills.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {formData.Skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all duration-300 ${isDark ? 'bg-blue-600/30 text-blue-300 border border-blue-500/30' : 'bg-blue-100 text-blue-700 border border-blue-300'}`}
                      >
                        {skill}
                        <button
                          onClick={() => removeSkill(skill)}
                          className="hover:text-red-400 transition-colors"
                        >
                          ✕
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Optional Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className={`block text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    Topic <span className="text-xs font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={formData.Topic}
                    onChange={(e) => handleInputChange('Topic', e.target.value)}
                    placeholder="e.g., Career Growth"
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 ${
                      isDark
                        ? 'bg-slate-700/50 border-blue-500/30 text-white placeholder-gray-500 focus:border-blue-500 focus:bg-slate-700'
                        : 'bg-white border-blue-200 text-gray-900 placeholder-gray-400 focus:border-blue-400 focus:bg-blue-50'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500/50`}
                  />
                </div>
                <div className="space-y-2">
                  <label className={`block text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    Call to Action <span className="text-xs font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={formData.CTA}
                    onChange={(e) => handleInputChange('CTA', e.target.value)}
                    placeholder="e.g., DM for collaboration"
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 ${
                      isDark
                        ? 'bg-slate-700/50 border-blue-500/30 text-white placeholder-gray-500 focus:border-blue-500 focus:bg-slate-700'
                        : 'bg-white border-blue-200 text-gray-900 placeholder-gray-400 focus:border-blue-400 focus:bg-blue-50'
                    } focus:outline-none focus:ring-2 focus:ring-blue-500/50`}
                  />
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={handleGeneratePost}
                disabled={!canGenerate || loading}
                className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
                  canGenerate && !loading
                    ? isDark
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-xl hover:shadow-blue-500/50'
                      : 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:shadow-xl hover:shadow-blue-400/50'
                    : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                }`}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Generating Your Post...
                  </span>
                ) : (
                  '✨ Generate LinkedIn Post'
                )}
              </button>
            </div>
          </div>
        )}

        {/* Preview */}
        {step === 'preview' && generatedPost && (
          <div className="space-y-6">
            <button
              onClick={() => setStep('form')}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${isDark ? 'bg-slate-700 text-white hover:bg-slate-600' : 'bg-white text-gray-900 hover:bg-gray-100 border border-gray-200'}`}
            >
              ← Edit Information
            </button>

            <div className={`p-8 rounded-2xl shadow-xl backdrop-blur-sm transition-all duration-300 ${isDark ? 'bg-slate-800/90 border border-blue-500/30' : 'bg-white/90 border border-blue-200'}`}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-12 h-12 rounded-full ${isDark ? 'bg-gradient-to-br from-blue-600 to-indigo-600' : 'bg-gradient-to-br from-blue-400 to-indigo-400'} flex items-center justify-center text-white font-bold text-lg`}>
                  {formData.Name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{formData.Name}</h3>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{formData.Role}</p>
                </div>
              </div>

              <h2 className={`text-2xl font-bold mb-4 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                {generatedPost.Title}
              </h2>

              <div className={`mb-6 whitespace-pre-line leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                {generatedPost.Body}
              </div>

              <div className="flex flex-wrap gap-2">
                {(generatedPost.Hashtags || []).map((tag, idx) => (
                  <span
                    key={idx}
                    className={`px-3 py-1 rounded-lg text-sm font-medium ${isDark ? 'bg-blue-600/20 text-blue-400' : 'bg-blue-100 text-blue-600'}`}
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex gap-4">
                <button
                  onClick={handleCopyToClipboard}
                  className={`flex-1 py-3 rounded-xl font-semibold transition-all duration-300 ${isDark ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-blue-500 text-white hover:bg-blue-600'}`}
                >
                  📋 Copy to Clipboard
                </button>
                <button
                  onClick={handleGeneratePost}
                  className={`flex-1 py-3 rounded-xl font-semibold transition-all duration-300 ${isDark ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-indigo-500 text-white hover:bg-indigo-600'}`}
                >
                  🔄 Regenerate
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}