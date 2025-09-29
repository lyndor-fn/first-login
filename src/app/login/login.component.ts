import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-container">
      <!-- Background animé -->
      <div class="background-animation">
        <div class="floating-shape" *ngFor="let shape of shapes" 
             [style]="shape.style"></div>
      </div>

      <!-- Container principal -->
      <div class="login-card">
        <!-- En-tête -->
        <div class="login-header">
          <div class="logo">
            <span class="logo-icon">🔐</span>
            <h1>AngularVision</h1>
          </div>
          <p class="welcome-text">Content de vous revoir !</p>
        </div>

        <!-- Formulaire -->
        <form class="login-form" (ngSubmit)="login()" #loginForm="ngForm">
          <div class="form-group">
            <label for="email" class="form-label">
              <span class="label-icon">📧</span>
              Adresse email
            </label>
            <div class="input-container">
              <input 
                type="email" 
                id="email"
                [(ngModel)]="email" 
                name="email" 
                required
                placeholder="votre@email.com"
                class="form-input"
                [class.error]="showErrors && loginForm.controls['email']?.invalid"
                (focus)="onInputFocus()"
              >
              <span class="input-icon">✉️</span>
            </div>
            <div class="error-message" *ngIf="showErrors && loginForm.controls['email']?.invalid">
              Veuillez entrer une adresse email valide
            </div>
          </div>

          <div class="form-group">
            <label for="password" class="form-label">
              <span class="label-icon">🔒</span>
              Mot de passe
            </label>
            <div class="input-container">
              <input 
                type="{{ showPassword ? 'text' : 'password' }}" 
                id="password"
                [(ngModel)]="password" 
                name="password" 
                required
                placeholder="Votre mot de passe"
                class="form-input"
                [class.error]="showErrors && loginForm.controls['password']?.invalid"
                (focus)="onInputFocus()"
              >
              <span class="input-icon password-toggle" (click)="togglePasswordVisibility()">
                {{ showPassword ? '👁️' : '👁️‍🗨️' }}
              </span>
            </div>
            <div class="error-message" *ngIf="showErrors && loginForm.controls['password']?.invalid">
              Le mot de passe est requis
            </div>
          </div>

          <!-- Options -->
          <div class="form-options">
            <label class="checkbox-container">
              <input type="checkbox" [(ngModel)]="rememberMe" name="rememberMe">
              <span class="checkmark"></span>
              Se souvenir de moi
            </label>
            <a href="#" class="forgot-password">Mot de passe oublié ?</a>
          </div>

          <!-- Bouton de connexion -->
          <button type="submit" class="login-btn" [disabled]="isLoading">
            <span class="btn-content">
              <span class="btn-icon" [class.loading]="isLoading">
                {{ isLoading ? '⏳' : '🚀' }}
              </span>
              {{ isLoading ? 'Connexion...' : 'Se connecter' }}
            </span>
            <span class="btn-progress" [class.active]="isLoading"></span>
          </button>

          <!-- Séparateur -->
          <div class="separator">
            <span>ou continuer avec</span>
          </div>

          <!-- Login sociaux -->
          <div class="social-login">
            <button type="button" class="social-btn google" (click)="socialLogin('google')">
              <span class="social-icon">🔍</span>
              Google
            </button>
            <button type="button" class="social-btn github" (click)="socialLogin('github')">
              <span class="social-icon">💻</span>
              GitHub
            </button>
            <button type="button" class="social-btn microsoft" (click)="socialLogin('microsoft')">
              <span class="social-icon">Ⓜ️</span>
              Microsoft
            </button>
          </div>

          <!-- Message d'erreur -->
          <div class="error-alert" *ngIf="errorMessage" @fadeIn>
            <span class="alert-icon">⚠️</span>
            {{ errorMessage }}
          </div>
        </form>

        <!-- Pied de page -->
        <div class="login-footer">
          <p>Nouveau sur AngularVision ? 
            <a href="#" class="signup-link" (click)="goToSignup()">Créer un compte</a>
          </p>
        </div>
      </div>

      <!-- Informations de démo -->
      <div class="demo-info">
        <div class="demo-card">
          <h4>💡 Identifiants de démonstration</h4>
          <p><strong>Email :</strong> test@email.com</p>
          <p><strong>Mot de passe :</strong> 1234</p>
          <button class="demo-btn" (click)="fillDemoCredentials()">
            Remplir automatiquement
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
      position: relative;
      overflow: hidden;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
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

    .floating-shape {
      position: absolute;
      background: rgba(255, 255, 255, 0.1);
      animation: float 8s ease-in-out infinite;
      border-radius: 50%;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0) rotate(0deg) scale(1); }
      33% { transform: translateY(-20px) rotate(120deg) scale(1.1); }
      66% { transform: translateY(10px) rotate(240deg) scale(0.9); }
    }

    /* Carte de login */
    .login-card {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(20px);
      padding: 3rem;
      border-radius: 25px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
      width: 100%;
      max-width: 450px;
      position: relative;
      z-index: 10;
      border: 1px solid rgba(255, 255, 255, 0.2);
    }

    /* En-tête */
    .login-header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .logo {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      margin-bottom: 0.5rem;
    }

    .logo-icon {
      font-size: 2.5rem;
    }

    .logo h1 {
      background: linear-gradient(45deg, #667eea, #764ba2);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin: 0;
      font-size: 2rem;
    }

    .welcome-text {
      color: #666;
      font-size: 1.1rem;
      margin: 0;
    }

    /* Formulaire */
    .login-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .form-label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-weight: 600;
      color: #333;
      font-size: 0.9rem;
    }

    .input-container {
      position: relative;
      display: flex;
      align-items: center;
    }

    .form-input {
      width: 100%;
      padding: 1rem 3rem 1rem 1rem;
      border: 2px solid #e1e5e9;
      border-radius: 12px;
      font-size: 1rem;
      transition: all 0.3s ease;
      background: #fff;
    }

    .form-input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
      transform: translateY(-2px);
    }

    .form-input.error {
      border-color: #ff4757;
    }

    .input-icon {
      position: absolute;
      right: 1rem;
      font-size: 1.2rem;
      cursor: pointer;
      transition: transform 0.3s ease;
    }

    .password-toggle:hover {
      transform: scale(1.2);
    }

    .error-message {
      color: #ff4757;
      font-size: 0.8rem;
      margin-top: 0.25rem;
    }

    /* Options */
    .form-options {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.9rem;
    }

    .checkbox-container {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
    }

    .forgot-password {
      color: #667eea;
      text-decoration: none;
      transition: color 0.3s ease;
    }

    .forgot-password:hover {
      color: #764ba2;
      text-decoration: underline;
    }

    /* Bouton de connexion */
    .login-btn {
      position: relative;
      background: linear-gradient(45deg, #667eea, #764ba2);
      color: white;
      border: none;
      padding: 1rem 2rem;
      border-radius: 12px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      overflow: hidden;
    }

    .login-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
    }

    .login-btn:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    .btn-content {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
    }

    .btn-icon.loading {
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    .btn-progress {
      position: absolute;
      bottom: 0;
      left: 0;
      height: 3px;
      background: linear-gradient(45deg, #4CAF50, #45a049);
      width: 0%;
      transition: width 0.3s ease;
    }

    .btn-progress.active {
      width: 100%;
      animation: progress 2s ease-in-out;
    }

    @keyframes progress {
      0% { width: 0%; }
      100% { width: 100%; }
    }

    /* Séparateur */
    .separator {
      display: flex;
      align-items: center;
      text-align: center;
      color: #666;
      font-size: 0.9rem;
      margin: 1rem 0;
    }

    .separator::before,
    .separator::after {
      content: '';
      flex: 1;
      border-bottom: 1px solid #e1e5e9;
    }

    .separator span {
      padding: 0 1rem;
    }

    /* Login sociaux */
    .social-login {
      display: flex;
      gap: 1rem;
      justify-content: center;
    }

    .social-btn {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 0.75rem;
      border: 2px solid #e1e5e9;
      border-radius: 10px;
      background: white;
      cursor: pointer;
      transition: all 0.3s ease;
      font-weight: 500;
    }

    .social-btn:hover {
      transform: translateY(-2px);
      border-color: #667eea;
    }

    .social-btn.google:hover { background: #f8f9fa; }
    .social-btn.github:hover { background: #f6f8fa; }
    .social-btn.microsoft:hover { background: #f3f2f1; }

    /* Alertes */
    .error-alert {
      background: #ffe6e6;
      color: #ff4757;
      padding: 1rem;
      border-radius: 10px;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.9rem;
    }

    /* Pied de page */
    .login-footer {
      text-align: center;
      margin-top: 2rem;
      padding-top: 1rem;
      border-top: 1px solid #e1e5e9;
      color: #666;
    }

    .signup-link {
      color: #667eea;
      text-decoration: none;
      font-weight: 600;
      transition: color 0.3s ease;
    }

    .signup-link:hover {
      color: #764ba2;
      text-decoration: underline;
    }

    /* Info démo */
    .demo-info {
      position: absolute;
      bottom: 2rem;
      left: 2rem;
      z-index: 10;
    }

    .demo-card {
      background: rgba(0, 0, 0, 0.8);
      color: white;
      padding: 1rem;
      border-radius: 10px;
      backdrop-filter: blur(10px);
      max-width: 300px;
    }

    .demo-card h4 {
      margin: 0 0 0.5rem 0;
      color: #FFD700;
    }

    .demo-card p {
      margin: 0.25rem 0;
      font-size: 0.9rem;
    }

    .demo-btn {
      width: 100%;
      background: #667eea;
      color: white;
      border: none;
      padding: 0.5rem;
      border-radius: 5px;
      cursor: pointer;
      margin-top: 0.5rem;
      transition: background 0.3s ease;
    }

    .demo-btn:hover {
      background: #764ba2;
    }

    /* Animations */
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* Responsive */
    @media (max-width: 768px) {
      .login-container {
        padding: 1rem;
      }

      .login-card {
        padding: 2rem;
      }

      .social-login {
        flex-direction: column;
      }

      .demo-info {
        position: relative;
        bottom: auto;
        left: auto;
        margin-top: 2rem;
      }

      .demo-card {
        max-width: 100%;
      }
    }

    @media (max-width: 480px) {
      .login-card {
        padding: 1.5rem;
      }

      .form-options {
        flex-direction: column;
        gap: 1rem;
        align-items: flex-start;
      }
    }
  `]
})
export class LoginComponent implements OnInit {
  email = '';
  password = '';
  rememberMe = false;
  showPassword = false;
  isLoading = false;
  showErrors = false;
  errorMessage = '';

  shapes: any[] = [];

  constructor(private router: Router) {}

  ngOnInit() {
    this.generateShapes();
  }

  generateShapes() {
    for (let i = 0; i < 8; i++) {
      this.shapes.push({
        style: {
          width: `${Math.random() * 100 + 50}px`,
          height: `${Math.random() * 100 + 50}px`,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 5}s`,
          animationDuration: `${Math.random() * 15 + 10}s`,
          opacity: Math.random() * 0.3 + 0.1
        }
      });
    }
  }

  login() {
    this.showErrors = true;
    
    if (!this.email || !this.password) {
      this.errorMessage = 'Veuillez remplir tous les champs';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    // Simulation d'un appel API
    setTimeout(() => {
      if (this.email === 'test@email.com' && this.password === '1234') {
        // Connexion réussie
        this.isLoading = false;
        this.router.navigate(['/home']);
      } else {
        this.isLoading = false;
        this.errorMessage = 'Identifiants incorrects. Utilisez test@email.com / 1234';
      }
    }, 1500);
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onInputFocus() {
    this.showErrors = false;
    this.errorMessage = '';
  }

  socialLogin(provider: string) {
    this.isLoading = true;
    this.errorMessage = `Connexion avec ${provider}...`;
    
    setTimeout(() => {
      this.isLoading = false;
      this.errorMessage = `Fonctionnalité ${provider} en cours de développement`;
    }, 1000);
  }

  goToSignup() {
    this.errorMessage = 'Fonctionnalité d\'inscription bientôt disponible !';
  }

  fillDemoCredentials() {
    this.email = 'test@email.com';
    this.password = '1234';
    this.showErrors = false;
    this.errorMessage = '';
  }
}