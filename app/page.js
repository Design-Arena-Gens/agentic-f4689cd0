'use client';

import { useState } from 'react';

const nameFeedback = {
  'squaretrigger.com': {
    rating: 7.5,
    pros: [
      'Memorable and unique combination',
      'Modern tech-forward sound',
      'Good length and easy to pronounce',
      'Strong action-oriented word "trigger"'
    ],
    cons: [
      'Not immediately clear it\'s a marketing agency',
      'Could be confused with a gaming or tech startup',
      '"Square" might evoke old-fashioned connotations'
    ],
    brandability: 'Good',
    seoStrength: 'Moderate',
    summary: 'A solid, modern name with good memorability. Works well for a tech-savvy agency, though it requires brand building to communicate the marketing focus.',
    suggestions: 'Consider tagline: "Triggering Digital Growth" to clarify the marketing angle'
  },
  'digitalwebz.com': {
    rating: 5.0,
    pros: [
      'Clearly indicates digital/web services',
      'Short and easy to remember',
      'Affordable domain likely available'
    ],
    cons: [
      'The "z" spelling feels dated (early 2000s trend)',
      'Very generic - thousands of similar names exist',
      'Low professional credibility',
      'Difficult to trademark or stand out',
      'May appear amateur to corporate clients'
    ],
    brandability: 'Weak',
    seoStrength: 'Low (high competition)',
    summary: 'This name lacks distinctiveness and feels outdated. The "z" spelling trend has passed, and the generic nature makes it hard to build a premium brand.',
    suggestions: 'Consider a more unique approach that doesn\'t rely on trendy spelling variations'
  },
  'digitalvismo.com': {
    rating: 6.5,
    pros: [
      'Unique and memorable',
      '"Vismo" suggests vision/visualization',
      'Modern, professional sound',
      'Good for international markets',
      'Creates intrigue and curiosity'
    ],
    cons: [
      'Meaning not immediately clear',
      'Requires explanation and brand education',
      'Pronunciation might vary across regions',
      'Could be mistaken for a different industry'
    ],
    brandability: 'Good',
    seoStrength: 'High (unique term)',
    summary: 'An interesting blend that creates a distinctive brand. The coined term "vismo" gives you a clean slate to define your brand identity.',
    suggestions: 'Leverage the "vision" aspect in your branding - "Digital Vismo: Visionary Marketing Solutions"'
  },
  'madmindsmarketing.com': {
    rating: 8.0,
    pros: [
      'Clear industry identifier with "marketing"',
      'Memorable alliteration (Mad Minds Marketing)',
      'Suggests creativity and bold thinking',
      'Appeals to clients wanting innovative ideas',
      'Strong brandable acronym potential (MMM)',
      'Professional yet creative positioning'
    ],
    cons: [
      'Longer domain name (harder to type)',
      'Could be perceived as too playful for conservative clients',
      '"Mad" might have negative connotations in some contexts',
      'Common words make SEO more challenging'
    ],
    brandability: 'Excellent',
    seoStrength: 'Moderate',
    summary: 'The strongest option for a marketing agency. Clear, memorable, and perfectly balances creativity with professionalism. The alliteration makes it stick in people\'s minds.',
    suggestions: 'Consider shortening to "madminds.agency" or "madminds.marketing" for a cleaner look'
  }
};

export default function Home() {
  const [selectedName, setSelectedName] = useState(null);

  const names = [
    { id: 'squaretrigger.com', display: 'SquareTrigger.com' },
    { id: 'digitalwebz.com', display: 'DigitalWebz.com' },
    { id: 'digitalvismo.com', display: 'DigitalVismo.com' },
    { id: 'madmindsmarketing.com', display: 'MadMindsMarketing.com' }
  ];

  const getRatingColor = (rating) => {
    if (rating >= 8) return '#10b981';
    if (rating >= 6.5) return '#3b82f6';
    if (rating >= 5) return '#f59e0b';
    return '#ef4444';
  };

  const getStrengthColor = (strength) => {
    if (strength === 'Excellent' || strength === 'High (unique term)') return '#10b981';
    if (strength === 'Good' || strength === 'Moderate') return '#3b82f6';
    return '#f59e0b';
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h1 style={{
            color: 'white',
            fontSize: '48px',
            marginBottom: '10px',
            textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
          }}>
            Agency Name Feedback
          </h1>
          <p style={{
            color: 'rgba(255,255,255,0.9)',
            fontSize: '20px',
            margin: 0
          }}>
            Professional analysis for your digital marketing agency names
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
          marginBottom: '40px'
        }}>
          {names.map((name) => {
            const feedback = nameFeedback[name.id];
            return (
              <div
                key={name.id}
                onClick={() => setSelectedName(selectedName === name.id ? null : name.id)}
                style={{
                  background: 'white',
                  borderRadius: '16px',
                  padding: '24px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  transform: selectedName === name.id ? 'scale(1.02)' : 'scale(1)',
                  boxShadow: selectedName === name.id
                    ? '0 20px 40px rgba(0,0,0,0.3)'
                    : '0 10px 20px rgba(0,0,0,0.1)',
                  border: selectedName === name.id ? '3px solid #667eea' : '3px solid transparent'
                }}
              >
                <h2 style={{
                  fontSize: '22px',
                  marginBottom: '16px',
                  color: '#1f2937',
                  wordBreak: 'break-word'
                }}>
                  {name.display}
                </h2>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '12px'
                }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: getRatingColor(feedback.rating),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '24px',
                    fontWeight: 'bold'
                  }}>
                    {feedback.rating}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>
                      Overall Rating
                    </div>
                    <div style={{
                      height: '8px',
                      background: '#e5e7eb',
                      borderRadius: '4px',
                      overflow: 'hidden'
                    }}>
                      <div style={{
                        height: '100%',
                        width: `${(feedback.rating / 10) * 100}%`,
                        background: getRatingColor(feedback.rating),
                        transition: 'width 0.5s ease'
                      }} />
                    </div>
                  </div>
                </div>
                <div style={{
                  fontSize: '14px',
                  color: '#4b5563',
                  marginBottom: '8px'
                }}>
                  Click to view detailed analysis →
                </div>
              </div>
            );
          })}
        </div>

        {selectedName && (
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '40px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.2)',
            animation: 'slideIn 0.3s ease'
          }}>
            <style jsx>{`
              @keyframes slideIn {
                from {
                  opacity: 0;
                  transform: translateY(20px);
                }
                to {
                  opacity: 1;
                  transform: translateY(0);
                }
              }
            `}</style>

            <div style={{ marginBottom: '30px' }}>
              <h2 style={{
                fontSize: '32px',
                color: '#1f2937',
                marginBottom: '20px',
                borderBottom: '3px solid #667eea',
                paddingBottom: '10px'
              }}>
                {names.find(n => n.id === selectedName)?.display}
              </h2>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '20px',
                marginBottom: '30px'
              }}>
                <div style={{
                  padding: '20px',
                  background: '#f9fafb',
                  borderRadius: '12px',
                  border: '2px solid #e5e7eb'
                }}>
                  <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>
                    Brandability
                  </div>
                  <div style={{
                    fontSize: '20px',
                    fontWeight: 'bold',
                    color: getStrengthColor(nameFeedback[selectedName].brandability)
                  }}>
                    {nameFeedback[selectedName].brandability}
                  </div>
                </div>

                <div style={{
                  padding: '20px',
                  background: '#f9fafb',
                  borderRadius: '12px',
                  border: '2px solid #e5e7eb'
                }}>
                  <div style={{ fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>
                    SEO Strength
                  </div>
                  <div style={{
                    fontSize: '20px',
                    fontWeight: 'bold',
                    color: getStrengthColor(nameFeedback[selectedName].seoStrength)
                  }}>
                    {nameFeedback[selectedName].seoStrength}
                  </div>
                </div>
              </div>

              <div style={{
                background: '#eff6ff',
                border: '2px solid #3b82f6',
                borderRadius: '12px',
                padding: '20px',
                marginBottom: '30px'
              }}>
                <h3 style={{
                  fontSize: '18px',
                  color: '#1e40af',
                  marginBottom: '10px'
                }}>
                  Summary
                </h3>
                <p style={{
                  fontSize: '16px',
                  color: '#1f2937',
                  lineHeight: '1.6',
                  margin: 0
                }}>
                  {nameFeedback[selectedName].summary}
                </p>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '30px',
                marginBottom: '30px'
              }}>
                <div>
                  <h3 style={{
                    fontSize: '20px',
                    color: '#10b981',
                    marginBottom: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <span style={{ fontSize: '24px' }}>✓</span> Strengths
                  </h3>
                  <ul style={{
                    margin: 0,
                    paddingLeft: '20px',
                    lineHeight: '1.8'
                  }}>
                    {nameFeedback[selectedName].pros.map((pro, idx) => (
                      <li key={idx} style={{
                        fontSize: '16px',
                        color: '#1f2937',
                        marginBottom: '8px'
                      }}>
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 style={{
                    fontSize: '20px',
                    color: '#ef4444',
                    marginBottom: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <span style={{ fontSize: '24px' }}>⚠</span> Considerations
                  </h3>
                  <ul style={{
                    margin: 0,
                    paddingLeft: '20px',
                    lineHeight: '1.8'
                  }}>
                    {nameFeedback[selectedName].cons.map((con, idx) => (
                      <li key={idx} style={{
                        fontSize: '16px',
                        color: '#1f2937',
                        marginBottom: '8px'
                      }}>
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div style={{
                background: '#fef3c7',
                border: '2px solid #f59e0b',
                borderRadius: '12px',
                padding: '20px'
              }}>
                <h3 style={{
                  fontSize: '18px',
                  color: '#92400e',
                  marginBottom: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <span style={{ fontSize: '20px' }}>💡</span> Recommendation
                </h3>
                <p style={{
                  fontSize: '16px',
                  color: '#1f2937',
                  lineHeight: '1.6',
                  margin: 0
                }}>
                  {nameFeedback[selectedName].suggestions}
                </p>
              </div>
            </div>
          </div>
        )}

        <div style={{
          background: 'rgba(255,255,255,0.95)',
          borderRadius: '16px',
          padding: '30px',
          marginTop: '40px',
          textAlign: 'center'
        }}>
          <h3 style={{
            fontSize: '24px',
            color: '#1f2937',
            marginBottom: '20px'
          }}>
            Final Recommendation
          </h3>
          <div style={{
            fontSize: '18px',
            color: '#374151',
            lineHeight: '1.8',
            marginBottom: '20px'
          }}>
            <strong style={{ color: '#667eea', fontSize: '22px' }}>MadMindsMarketing.com</strong> is the strongest choice for a digital marketing agency.
            <br />
            It clearly communicates your industry while suggesting creativity and innovation.
          </div>
          <div style={{
            fontSize: '16px',
            color: '#6b7280',
            lineHeight: '1.6'
          }}>
            <strong>Runner-up:</strong> DigitalVismo.com offers uniqueness but requires more brand building.
            <br />
            <strong>Avoid:</strong> DigitalWebz.com feels outdated and generic.
          </div>
        </div>
      </div>
    </div>
  );
}
