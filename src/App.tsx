import React, { useState, useEffect } from 'react';
import './index.css';

// Anime data interface
interface Anime {
  id: number;
  title: string;
  description: string;
  currentEpisode: number;
  totalEpisodes: number;
  nextEpisode: string; // Days until next episode
  thumbnail: string;
  rating: number;
  genre: string[];
  status: 'airing' | 'completed' | 'upcoming';
}

// Comment interface
interface Comment {
  id: number;
  user: string;
  avatar: string;
  text: string;
  time: string;
  likes: number;
}

function App() {
  // Anime data
  const [animeList, setAnimeList] = useState<Anime[]>([
    {
      id: 1,
      title: 'Jujutsu Kaisen',
      description: 'A boy eats a cursed finger to save his friends, becoming the host of a powerful curse.',
      currentEpisode: 24,
      totalEpisodes: 26,
      nextEpisode: '2 days',
      thumbnail: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?w=400&h=225&fit=crop',
      rating: 8.6,
      genre: ['Action', 'Supernatural', 'Dark Fantasy'],
      status: 'airing'
    },
    {
      id: 2,
      title: 'Demon Slayer',
      description: 'A kind-hearted boy becomes a demon slayer to save his sister and hunt demons.',
      currentEpisode: 12,
      totalEpisodes: 18,
      nextEpisode: '3 days',
      thumbnail: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=225&fit=crop',
      rating: 8.7,
      genre: ['Action', 'Adventure', 'Fantasy'],
      status: 'airing'
    },
    {
      id: 3,
      title: 'Attack on Titan',
      description: 'Humans live in cities surrounded by enormous walls due to the Titans.',
      currentEpisode: 28,
      totalEpisodes: 30,
      nextEpisode: '5 days',
      thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w-400&h=225&fit=crop',
      rating: 9.0,
      genre: ['Action', 'Drama', 'Fantasy'],
      status: 'airing'
    },
    {
      id: 4,
      title: 'One Piece',
      description: 'Follows Monkey D. Luffy and his pirate crew in search of the ultimate treasure.',
      currentEpisode: 1075,
      totalEpisodes: 1100,
      nextEpisode: 'Tomorrow',
      thumbnail: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=400&h=225&fit=crop',
      rating: 8.7,
      genre: ['Action', 'Adventure', 'Comedy'],
      status: 'airing'
    }
  ]);

  // Live comments
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      user: 'AnimeFan42',
      avatar: 'AF',
      text: "Just watched the latest episode! The animation quality is absolutely insane! 🔥",
      time: '5 min ago',
      likes: 24
    },
    {
      id: 2,
      user: 'OtakuMaster',
      avatar: 'OM',
      text: 'Cannot wait for next weeks episode! The cliffhanger is killing me!',
      time: '12 min ago',
      likes: 18
    },
    {
      id: 3,
      user: 'WeebLord',
      avatar: 'WL',
      text: 'This is hands down the best season of the year! The character development is perfect.',
      time: '25 min ago',
      likes: 42
    },
    {
      id: 4,
      user: 'SenpaiNoticeMe',
      avatar: 'SN',
      text: 'Does anyone know when the English dub comes out?',
      time: '1 hour ago',
      likes: 8
    }
  ]);

  // Live viewers count
  const [liveViewers, setLiveViewers] = useState(0);

  // Countdown timer
  const [countdown, setCountdown] = useState({
    days: 2,
    hours: 5,
    minutes: 30,
    seconds: 45
  });

  // Simulate live viewers
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveViewers(prev => {
        const change = Math.floor(Math.random() * 10) - 3;
        return Math.max(150, prev + change);
      });
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) {
                days--;
              }
            }
          }
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // New comment
  const [newComment, setNewComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      const comment: Comment = {
        id: comments.length + 1,
        user: `User${Math.floor(Math.random() * 1000)}`,
        avatar: 'U' + Math.floor(Math.random() * 10),
        text: newComment,
        time: 'Just now',
        likes: 0
      };
      setComments([comment, ...comments]);
      setNewComment('');
    }
  };

  // Like a comment
  const handleLike = (id: number) => {
    setComments(comments.map(comment => 
      comment.id === id ? { ...comment, likes: comment.likes + 1 } : comment
    ));
  };

  // Calculate episode progress
  const getProgress = (current: number, total: number) => {
    return (current / total) * 100;
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1>
            <span className="logo">🎌</span>
            ANM-T: Live Anime Stream Dashboard
          </h1>
          <p className="subtitle">Real-time tracking, live comments, and instant updates</p>
          
          <div className="header-stats">
            <div className="stat">
              <span className="stat-value">{animeList.length}</span>
              <span className="stat-label">Active Shows</span>
            </div>
            <div className="stat">
              <span className="stat-value">{liveViewers.toLocaleString()}</span>
              <span className="stat-label">Live Viewers</span>
            </div>
            <div className="stat">
              <span className="stat-value">24/7</span>
              <span className="stat-label">Streaming</span>
            </div>
          </div>
        </div>
      </header>

      <main className="main-content">
        {/* Anime Grid */}
        <section className="anime-grid-section">
          <div className="section-header">
            <h2>📺 Currently Airing</h2>
            <div className="live-indicator">
              <span className="live-dot"></span>
              LIVE
            </div>
          </div>

          <div className="anime-grid">
            {animeList.map(anime => {
              const progress = getProgress(anime.currentEpisode, anime.totalEpisodes);
              
              return (
                <div key={anime.id} className="anime-card">
                  {/* Card Header */}
                  <div className="card-header">
                    <div className="anime-status">
                      <span className={`status-badge ${anime.status}`}>
                        {anime.status.toUpperCase()}
                      </span>
                      <span className="rating">⭐ {anime.rating}</span>
                    </div>
                    <div className="viewer-count">
                      <span className="eye-icon">👁️</span>
                      {Math.floor(Math.random() * 5000 + 1000).toLocaleString()}
                    </div>
                  </div>

                  {/* Thumbnail */}
                  <div className="thumbnail-container">
                    <img 
                      src={anime.thumbnail} 
                      alt={anime.title}
                      className="anime-thumbnail"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://via.placeholder.com/400x225/2D2D3D/FFFFFF?text=${encodeURIComponent(anime.title)}`;
                      }}
                    />
                    {anime.id === 1 && (
                      <div className="live-overlay">
                        <span className="live-badge">LIVE NOW</span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="card-content">
                    <h3 className="anime-title">{anime.title}</h3>
                    <p className="anime-description">{anime.description}</p>
                    
                    <div className="genre-tags">
                      {anime.genre.map((g, index) => (
                        <span key={index} className="genre-tag">{g}</span>
                      ))}
                    </div>

                    {/* Episode Progress */}
                    <div className="episode-info">
                      <div className="progress-container">
                        <div className="progress-labels">
                          <span>Episode {anime.currentEpisode}</span>
                          <span>{anime.totalEpisodes} total</span>
                        </div>
                        <div className="progress-bar">
                          <div 
                            className="progress-fill" 
                            style={{ width: `${progress}%` }}
                          ></div>
                        </div>
                        <div className="progress-text">
                          {progress.toFixed(1)}% Complete
                        </div>
                      </div>
                    </div>

                    {/* Next Episode */}
                    <div className="next-episode">
                      <span className="next-label">Next Episode:</span>
                      <span className="next-time">{anime.nextEpisode}</span>
                    </div>

                    {/* Action Buttons */}
                    <div className="card-actions">
                      <button className="watch-btn">
                        <span className="play-icon">▶️</span>
                        Watch Now
                      </button>
                      <button className="queue-btn">+ Queue</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Sidebar */}
        <aside className="sidebar">
          {/* Live Countdown */}
          <div className="countdown-widget">
            <h3>⏳ Next Episode Countdown</h3>
            <div className="countdown-display">
              <div className="countdown-unit">
                <span className="countdown-value">{countdown.days.toString().padStart(2, '0')}</span>
                <span className="countdown-label">DAYS</span>
              </div>
              <div className="countdown-separator">:</div>
              <div className="countdown-unit">
                <span className="countdown-value">{countdown.hours.toString().padStart(2, '0')}</span>
                <span className="countdown-label">HOURS</span>
              </div>
              <div className="countdown-separator">:</div>
              <div className="countdown-unit">
                <span className="countdown-value">{countdown.minutes.toString().padStart(2, '0')}</span>
                <span className="countdown-label">MINUTES</span>
              </div>
              <div className="countdown-separator">:</div>
              <div className="countdown-unit">
                <span className="countdown-value">{countdown.seconds.toString().padStart(2, '0')}</span>
                <span className="countdown-label">SECONDS</span>
              </div>
            </div>
          </div>

          {/* Live Comments */}
          <div className="comments-widget">
            <div className="widget-header">
              <h3>💬 Live Comments</h3>
              <span className="online-count">
                <span className="online-dot"></span>
                {comments.length} active
              </span>
            </div>

            <div className="comments-list">
              {comments.map(comment => (
                <div key={comment.id} className="comment-item">
                  <div className="comment-header">
                    <div className="comment-user">
                      <div className="user-avatar">{comment.avatar}</div>
                      <div>
                        <strong>{comment.user}</strong>
                        <span className="comment-time">{comment.time}</span>
                      </div>
                    </div>
                    <button 
                      className="like-btn"
                      onClick={() => handleLike(comment.id)}
                    >
                      👍 {comment.likes}
                    </button>
                  </div>
                  <p className="comment-text">{comment.text}</p>
                </div>
              ))}
            </div>

            {/* Comment Input */}
            <form onSubmit={handleSubmit} className="comment-form">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Type your comment..."
                className="comment-input"
              />
              <button type="submit" className="send-btn">Send</button>
            </form>
          </div>
        </aside>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>ANM-T Dashboard</h4>
            <p>Real-time anime streaming with zero latency</p>
          </div>
          <div className="footer-section">
            <h4>Features</h4>
            <ul>
              <li>Live Episode Tracking</li>
              <li>Real-time Comments</li>
              <li>Instant Updates</li>
              <li>No Login Required</li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Tech Stack</h4>
            <div className="tech-stack">
              <span className="tech-tag">React</span>
              <span className="tech-tag">TypeScript</span>
              <span className="tech-tag">Vite</span>
              <span className="tech-tag">CSS3</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 ANM-T Dashboard. Built for anime enthusiasts worldwide.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;