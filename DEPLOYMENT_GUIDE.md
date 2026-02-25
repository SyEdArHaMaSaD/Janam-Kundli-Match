# 🚀 Deployment Guide - AI Astrology Consultation App

Complete guide for deploying the backend and frontend to production.

---

## 📋 Pre-Deployment Checklist

- [ ] All features tested locally
- [ ] Environment variables documented
- [ ] Database backup created
- [ ] API keys secured
- [ ] CORS configured for production
- [ ] Error handling implemented
- [ ] Security best practices followed
- [ ] Performance optimized

---

## 🖥️ Backend Deployment

### Option 1: Deploy to Heroku (Recommended for Demo)

#### Prerequisites:
- Heroku account
- Heroku CLI installed
- Git installed

#### Steps:

1. **Install Heroku CLI:**
```bash
# Mac
brew tap heroku/brew && brew install heroku

# Windows
# Download from https://devcenter.heroku.com/articles/heroku-cli

# Verify installation
heroku --version
```

2. **Login to Heroku:**
```bash
heroku login
```

3. **Create Heroku App:**
```bash
cd backend
heroku create your-astrology-api
```

4. **Set Environment Variables:**
```bash
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI="your_mongodb_uri"
heroku config:set JWT_SECRET="your_jwt_secret"
heroku config:set JWT_EXPIRE=30d
heroku config:set OPENAI_API_KEY="your_openai_key"
heroku config:set OPENAI_MODEL=gpt-4
heroku config:set ELEVENLABS_API_KEY="your_elevenlabs_key"
heroku config:set ELEVENLABS_VOICE_ID="your_voice_id"
heroku config:set KUNDLI_API_URL="your_kundli_api_url"
heroku config:set KUNDLI_API_KEY="your_kundli_api_key"
heroku config:set ALLOWED_ORIGINS="https://your-frontend-url.com"
```

5. **Create Procfile:**
```bash
echo "web: node server.js" > Procfile
```

6. **Deploy:**
```bash
git init
git add .
git commit -m "Initial deployment"
heroku git:remote -a your-astrology-api
git push heroku main
```

7. **Verify Deployment:**
```bash
heroku open
# Visit: https://your-astrology-api.herokuapp.com/health
```

8. **View Logs:**
```bash
heroku logs --tail
```

---

### Option 2: Deploy to DigitalOcean/AWS/Azure

#### Using DigitalOcean Droplet:

1. **Create Droplet:**
   - Choose Ubuntu 20.04
   - Select plan (minimum: $5/month)
   - Add SSH key

2. **SSH into Server:**
```bash
ssh root@your_server_ip
```

3. **Setup Node.js:**
```bash
# Update system
apt update && apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt install -y nodejs

# Verify
node --version
npm --version
```

4. **Install PM2:**
```bash
npm install -g pm2
```

5. **Clone/Upload Code:**
```bash
cd /var/www
git clone your-repo-url astrology-backend
cd astrology-backend
npm install
```

6. **Create .env file:**
```bash
nano .env
# Add all environment variables
```

7. **Start with PM2:**
```bash
pm2 start server.js --name astrology-api
pm2 save
pm2 startup
```

8. **Setup Nginx as Reverse Proxy:**
```bash
apt install -y nginx

# Create config
nano /etc/nginx/sites-available/astrology-api

# Add configuration:
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Enable site
ln -s /etc/nginx/sites-available/astrology-api /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

9. **Setup SSL (Let's Encrypt):**
```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d your-domain.com
```

---

### Option 3: Deploy to Vercel

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Login:**
```bash
vercel login
```

3. **Deploy:**
```bash
cd backend
vercel
```

4. **Set Environment Variables:**
   - Go to Vercel Dashboard
   - Select your project
   - Settings → Environment Variables
   - Add all variables

---

## 📱 Frontend Deployment

### Option 1: Build Standalone App with EAS Build

#### Prerequisites:
- Expo account
- EAS CLI

#### Steps:

1. **Install EAS CLI:**
```bash
npm install -g eas-cli
```

2. **Login:**
```bash
eas login
```

3. **Configure EAS:**
```bash
cd frontend
eas build:configure
```

4. **Update API URL:**

Edit `src/constants/config.js`:
```javascript
export const API_URL = 'https://your-backend-url.com/api';
```

5. **Build for Android:**
```bash
eas build --platform android
```

Options:
- APK (for testing): `eas build -p android --profile preview`
- AAB (for Play Store): `eas build -p android --profile production`

6. **Build for iOS:**
```bash
eas build --platform ios
```

7. **Download Build:**
- Check status: `eas build:list`
- Download from dashboard or CLI

---

### Option 2: Publish to App Stores

#### Google Play Store (Android):

1. **Prepare App:**
   - Create app icon (1024x1024)
   - Prepare screenshots
   - Write description

2. **Build AAB:**
```bash
eas build --platform android --profile production
```

3. **Create Play Store Account:**
   - Pay $25 one-time fee
   - Create app listing

4. **Upload AAB:**
   - Go to Play Console
   - Create new release
   - Upload AAB file
   - Fill in release details
   - Submit for review

#### Apple App Store (iOS):

1. **Requirements:**
   - Apple Developer Account ($99/year)
   - Mac computer (for testing)

2. **Build IPA:**
```bash
eas build --platform ios --profile production
```

3. **Create App Store Listing:**
   - Go to App Store Connect
   - Create new app
   - Fill in details

4. **Submit:**
   - Upload build using Transporter app
   - Submit for review

---

### Option 3: Web Deployment (Expo Web)

1. **Build Web Version:**
```bash
cd frontend
expo build:web
```

2. **Deploy to Netlify:**
```bash
npm install -g netlify-cli
netlify login
netlify deploy --dir=web-build --prod
```

3. **Or Deploy to Vercel:**
```bash
vercel --prod
```

---

## 🔒 Production Security Checklist

### Backend:
- [ ] HTTPS enabled (SSL certificate)
- [ ] Environment variables secured
- [ ] Rate limiting implemented
- [ ] CORS properly configured
- [ ] Input validation on all endpoints
- [ ] Error messages don't expose sensitive info
- [ ] Database secured with strong password
- [ ] API keys rotated regularly
- [ ] Logging and monitoring enabled
- [ ] Backups automated

### Frontend:
- [ ] API keys not exposed in code
- [ ] HTTPS enforced
- [ ] Secure storage for tokens
- [ ] Input sanitization
- [ ] No console.logs in production
- [ ] Error boundaries implemented

---

## 📊 Monitoring & Maintenance

### Backend Monitoring:

1. **Setup Monitoring Service:**
   - [Uptime Robot](https://uptimerobot.com/) - Free
   - [New Relic](https://newrelic.com/) - Paid
   - [DataDog](https://www.datadoghq.com/) - Paid

2. **Log Monitoring:**
```bash
# PM2 logs
pm2 logs

# Heroku logs
heroku logs --tail

# Check server status
pm2 status
```

3. **Setup Alerts:**
   - Server downtime
   - High error rates
   - Performance issues
   - Database issues

### Database Backups:

**MongoDB Atlas:**
- Automatic backups enabled
- Configure backup schedule
- Test restore process

**Manual Backup:**
```bash
mongodump --uri="mongodb+srv://..." --out=backup/
```

---

## 🚀 Performance Optimization

### Backend:
- [ ] Enable gzip compression
- [ ] Implement caching (Redis)
- [ ] Optimize database queries
- [ ] Use connection pooling
- [ ] Implement CDN for static assets

### Frontend:
- [ ] Enable code splitting
- [ ] Optimize images
- [ ] Lazy load components
- [ ] Cache API responses
- [ ] Minimize bundle size

---

## 📈 Scaling Considerations

### When to Scale:

1. **Horizontal Scaling:**
   - Add more server instances
   - Use load balancer

2. **Vertical Scaling:**
   - Upgrade server resources
   - Increase RAM/CPU

3. **Database Scaling:**
   - MongoDB Atlas auto-scaling
   - Read replicas for read-heavy apps
   - Sharding for large datasets

---

## 🔄 CI/CD Pipeline (Optional)

### Using GitHub Actions:

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{secrets.HEROKU_API_KEY}}
          heroku_app_name: "your-app-name"
          heroku_email: "your-email@example.com"

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      - name: Build and Deploy
        run: |
          cd frontend
          npm install
          eas build --platform android --non-interactive
```

---

## 📝 Post-Deployment Tasks

- [ ] Test all features in production
- [ ] Monitor error logs
- [ ] Setup analytics (Google Analytics, Mixpanel)
- [ ] Create user documentation
- [ ] Setup support channels
- [ ] Plan for updates and maintenance

---

## 🆘 Troubleshooting Production Issues

### Common Issues:

1. **App Crashes:**
   - Check logs
   - Verify environment variables
   - Check database connection

2. **Slow Performance:**
   - Monitor server resources
   - Optimize database queries
   - Enable caching

3. **API Errors:**
   - Check API key quotas
   - Verify third-party service status
   - Check rate limits

---

## 📞 Support Resources

- Heroku Support: https://help.heroku.com
- Expo Support: https://expo.dev/support
- MongoDB Support: https://www.mongodb.com/support
- OpenAI Support: https://help.openai.com

---

**Your app is now live! 🎉**

Remember to:
- Monitor regularly
- Update dependencies
- Respond to user feedback
- Plan for scaling

Good luck with your deployment! 🚀

