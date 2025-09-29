import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="home-container">
      <!-- Background animé -->
      <div class="background-animation">
        <div class="floating-bubble" *ngFor="let bubble of bubbles" 
             [style]="bubble.style"></div>
      </div>

      <!-- Header avec navigation -->
      <header class="main-header">
        <div class="header-content">
          <div class="logo">
            <span class="logo-icon">🚀</span>
            <h1>AngularVision</h1>
          </div>
          <nav class="nav-menu">
            <a href="#" class="nav-item active">Accueil</a>
            <a href="#" class="nav-item">Services</a>
            <a href="#" class="nav-item">Projets</a>
            <a href="#" class="nav-item">Contact</a>
          </nav>
          <div class="user-info">
            <span class="user-avatar">👤</span>
            <span class="user-name">Lindor</span>
          </div>
        </div>
      </header>

      <!-- Hero Section -->
      <section class="hero-section">
        <div class="hero-content">
          <div class="welcome-badge">
            <span class="badge-icon">🎉</span>
            Bienvenue sur AngularVision
          </div>
          <h2 class="hero-title">
            Créons ensemble l'<span class="highlight">avenir numérique</span>
          </h2>
          <p class="hero-description">
            Découvrez une expérience utilisateur exceptionnelle avec nos solutions 
            innovantes développées en Angular. Performance, élégance et fonctionnalité.
          </p>
          
          <!-- Statistiques -->
          <div class="stats-container">
            <div class="stat-item">
              <div class="stat-number">{{ stats.projects }}+</div>
              <div class="stat-label">Projets réalisés</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">{{ stats.users }}K+</div>
              <div class="stat-label">Utilisateurs satisfaits</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">{{ stats.experience }}+</div>
              <div class="stat-label">Ans d'expérience</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Cards Grid -->
      <section class="features-section">
        <h3 class="section-title">Fonctionnalités principales</h3>
        <div class="cards-grid">
          <div class="feature-card" *ngFor="let feature of features">
            <div class="card-icon">{{ feature.icon }}</div>
            <h4>{{ feature.title }}</h4>
            <p>{{ feature.description }}</p>
            <button class="card-btn">Découvrir →</button>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="cta-section">
        <div class="cta-card">
          <h3>Prêt à commencer votre projet ?</h3>
          <p>Rejoignez des milliers d'utilisateurs satisfaits</p>
          <div class="cta-buttons">
            <button class="btn primary large">
              <span class="btn-icon">🚀</span>
              Commencer maintenant
            </button>
            <button class="btn secondary large">
              <span class="btn-icon">📞</span>
              Nous contacter
            </button>
          </div>
        </div>
      </section>

      <!-- Footer amélioré -->
      <footer class="main-footer">
        <div class="footer-content">
          <div class="footer-section">
            <h4>AngularVision</h4>
            <p>Création d'applications web modernes et performantes.</p>
            <div class="social-links">
              <a href="#" class="social-link">📘</a>
              <a href="#" class="social-link">🐦</a>
              <a href="#" class="social-link">💼</a>
              <a href="#" class="social-link">📷</a>
            </div>
          </div>
          
          <div class="footer-section">
            <h4>Navigation</h4>
            <a href="#">Accueil</a>
            <a href="#">Services</a>
            <a href="#">Projets</a>
            <a href="#">Contact</a>
          </div>
          
          <div class="footer-section">
            <h4>Contact</h4>
            <p>📧 contact@angularvision.com</p>
            <p>📞 +33 1 23 45 67 89</p>
            <p>📍 Paris, France</p>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p>✨ {{ today | date:'fullDate' }} • Crafted with ❤️ by Lindor ✨</p>
          <div class="tech-badges">
            <span class="tech-badge">Angular 17</span>
            <span class="tech-badge">TypeScript</span>
            <span class="tech-badge">SCSS</span>
          </div>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    .home-container {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      position: relative;
      overflow-x: hidden;
    }

    /* Background animé */
    .background-animation {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 0;
    }

    .floating-bubble {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.1);
      animation: float 6s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-20px) rotate(180deg); }
    }

    /* Header */
    .main-header {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      padding: 1rem 0;
      position: relative;
      z-index: 100;
      border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    }

    .header-content {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 2rem;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: white;
    }

    .logo-icon { font-size: 2rem; }

    .nav-menu {
      display: flex;
      gap: 2rem;
    }

    .nav-item {
      color: white;
      text-decoration: none;
      padding: 0.5rem 1rem;
      border-radius: 25px;
      transition: all 0.3s ease;
    }

    .nav-item:hover, .nav-item.active {
      background: rgba(255, 255, 255, 0.2);
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: white;
    }

    /* Hero Section */
    .hero-section {
      position: relative;
      z-index: 10;
      padding: 4rem 2rem;
      text-align: center;
      color: white;
    }

    .welcome-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(255, 255, 255, 0.2);
      padding: 0.5rem 1rem;
      border-radius: 25px;
      margin-bottom: 1rem;
    }

    .hero-title {
      font-size: 3.5rem;
      margin-bottom: 1rem;
      font-weight: 700;
    }

    .highlight {
      background: linear-gradient(45deg, #FFD700, #FFA500);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .hero-description {
      font-size: 1.2rem;
      max-width: 600px;
      margin: 0 auto 3rem;
      opacity: 0.9;
    }

    /* Statistiques */
    .stats-container {
      display: flex;
      justify-content: center;
      gap: 3rem;
      margin-top: 3rem;
    }

    .stat-item {
      text-align: center;
    }

    .stat-number {
      font-size: 3rem;
      font-weight: bold;
      background: linear-gradient(45deg, #FFD700, #FFA500);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .stat-label {
      font-size: 1rem;
      opacity: 0.8;
    }

    /* Features Section */
    .features-section {
      position: relative;
      z-index: 10;
      padding: 4rem 2rem;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
    }

    .section-title {
      text-align: center;
      color: white;
      font-size: 2.5rem;
      margin-bottom: 3rem;
    }

    .cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }

    .feature-card {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      padding: 2rem;
      border-radius: 20px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: white;
      text-align: center;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .feature-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    }

    .card-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .card-btn {
      background: transparent;
      border: 2px solid white;
      color: white;
      padding: 0.5rem 1.5rem;
      border-radius: 25px;
      cursor: pointer;
      transition: all 0.3s ease;
      margin-top: 1rem;
    }

    .card-btn:hover {
      background: white;
      color: #667eea;
    }

    /* CTA Section */
    .cta-section {
      position: relative;
      z-index: 10;
      padding: 4rem 2rem;
      text-align: center;
    }

    .cta-card {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      padding: 3rem;
      border-radius: 20px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: white;
      max-width: 600px;
      margin: 0 auto;
    }

    .cta-buttons {
      display: flex;
      gap: 1rem;
      justify-content: center;
      margin-top: 2rem;
      flex-wrap: wrap;
    }

    /* Boutons */
    .btn {
      border: none;
      padding: 1rem 2rem;
      border-radius: 50px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 600;
      transition: all 0.3s ease;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
    }

    .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
    }

    .btn.primary {
      background: linear-gradient(45deg, #4CAF50, #45a049);
      color: white;
    }

    .btn.secondary {
      background: linear-gradient(45deg, #2196F3, #1976D2);
      color: white;
    }

    .btn.danger {
      background: linear-gradient(45deg, #f44336, #d32f2f);
      color: white;
    }

    .btn.large {
      padding: 1.2rem 2.5rem;
      font-size: 1.1rem;
    }

    /* Footer */
    .main-footer {
      background: rgba(0, 0, 0, 0.3);
      color: white;
      padding: 3rem 2rem 1rem;
      position: relative;
      z-index: 10;
    }

    .footer-content {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
      margin-bottom: 2rem;
    }

    .footer-section h4 {
      margin-bottom: 1rem;
      color: #FFD700;
    }

    .footer-section a {
      display: block;
      color: white;
      text-decoration: none;
      margin-bottom: 0.5rem;
      transition: color 0.3s ease;
    }

    .footer-section a:hover {
      color: #FFD700;
    }

    .social-links {
      display: flex;
      gap: 1rem;
      margin-top: 1rem;
    }

    .social-link {
      font-size: 1.5rem;
      transition: transform 0.3s ease;
    }

    .social-link:hover {
      transform: scale(1.2);
    }

    .footer-bottom {
      border-top: 1px solid rgba(255, 255, 255, 0.2);
      padding-top: 2rem;
      text-align: center;
    }

    .tech-badges {
      display: flex;
      justify-content: center;
      gap: 1rem;
      margin-top: 1rem;
    }

    .tech-badge {
      background: rgba(255, 255, 255, 0.2);
      padding: 0.3rem 0.8rem;
      border-radius: 15px;
      font-size: 0.8rem;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .header-content {
        flex-direction: column;
        gap: 1rem;
      }

      .nav-menu {
        flex-wrap: wrap;
        justify-content: center;
      }

      .hero-title {
        font-size: 2.5rem;
      }

      .stats-container {
        flex-direction: column;
        gap: 1rem;
      }

      .cta-buttons {
        flex-direction: column;
        align-items: center;
      }

      .btn.large {
        width: 100%;
        max-width: 300px;
        justify-content: center;
      }
    }
  `]
})
export class HomeComponent implements OnInit {
  today = new Date();
  
  // Données pour les statistiques
  stats = {
    projects: 150,
    users: 25,
    experience: 5
  };

  // Données pour les fonctionnalités
  features = [
    {
      icon: '⚡',
      title: 'Performance Optimale',
      description: 'Applications ultra-rapides avec chargement instantané'
    },
    {
      icon: '🎨',
      title: 'Design Moderne',
      description: 'Interfaces utilisateur élégantes et intuitives'
    },
    {
      icon: '🔒',
      title: 'Sécurité Renforcée',
      description: 'Protection avancée de vos données'
    },
    {
      icon: '📱',
      title: 'Responsive Design',
      description: 'Compatible avec tous vos appareils'
    },
    {
      icon: '🛠️',
      title: 'Maintenance Facile',
      description: 'Mises à jour simples et automatiques'
    },
    {
      icon: '🌐',
      title: 'Multi-langues',
      description: 'Support de plusieurs langues internationales'
    }
  ];

  // Bulles pour l'arrière-plan animé
  bubbles: any[] = [];

  ngOnInit() {
    this.generateBubbles();
  }

  generateBubbles() {
    for (let i = 0; i < 15; i++) {
      this.bubbles.push({
        style: {
          width: `${Math.random() * 60 + 20}px`,
          height: `${Math.random() * 60 + 20}px`,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 5}s`,
          animationDuration: `${Math.random() * 10 + 5}s`
        }
      });
    }
  }
}