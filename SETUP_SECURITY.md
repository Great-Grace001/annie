# Security Configuration Guide
# Shop with Annie - Configuration Instructions

## 🚀 Quick Start Security Setup

### Step 1: HTTPS/SSL Certificate
**Recommended Provider:** Let's Encrypt (Free)

```bash
# Using Certbot on Linux
sudo apt-get install certbot python3-certbot-apache
sudo certbot certonly --apache -d yourdomain.com -d www.yourdomain.com
```

**For cPanel/Shared Hosting:**
1. Go to AutoSSL in cPanel
2. Enable AutoSSL
3. Certificate will auto-renew every 90 days

### Step 2: Server Configuration

**For Apache Servers:**
1. Ensure `.htaccess` file exists in website root
2. Verify mod_rewrite and mod_headers are enabled:
   ```bash
   a2enmod rewrite
   a2enmod headers
   a2enmod deflate
   ```
3. Restart Apache:
   ```bash
   sudo systemctl restart apache2
   ```

**For Nginx Servers:**
1. Copy configuration from `nginx.conf`
2. Update your nginx server block in `/etc/nginx/sites-available/yourdomain`
3. Test configuration:
   ```bash
   sudo nginx -t
   sudo systemctl restart nginx
   ```

### Step 3: Verify Security Headers

After deployment, test your security:

1. **Mozilla Observatory:**
   - Visit: https://observatory.mozilla.org/
   - Enter your domain
   - Aim for A+ rating

2. **SecurityHeaders.com:**
   - Visit: https://securityheaders.com/
   - Enter your domain
   - All headers should be present

3. **SSL Labs (Optional):**
   - Visit: https://www.ssllabs.com/ssltest/
   - Test only if HTTPS is enabled
   - Aim for A+ rating

## 🔐 Core Security Features Enabled

### ✅ Content Security Policy (CSP)
Prevents XSS attacks by controlling resource loading:
- Only allows scripts from approved sources
- Blocks inline scripts except where explicitly allowed
- Blocks iframe embedding of your site

### ✅ HTTP Security Headers
```
X-Frame-Options: DENY                    # No clickjacking
X-Content-Type-Options: nosniff          # No MIME sniffing
X-XSS-Protection: 1; mode=block          # XSS protection
Referrer-Policy: strict-origin            # Control referrer data
Permissions-Policy: geolocation=()        # Disable unused features
```

### ✅ Subresource Integrity (SRI)
All external resources have integrity hashes:
- Tailwind CSS ✓
- Google Fonts ✓
- Lucide Icons ✓

### ✅ Strict Form Validation
- Email validation on client & server
- Double-click prevention
- Input sanitization

## 🛡️ Production Recommendations

### 1. Environment Variables
Create a `.env` file (not committed to git):
```
SITE_URL=https://yourdomain.com
ENVIRONMENT=production
LOG_LEVEL=error
```

### 2. Secrets Management
**Never include in code:**
- API keys
- Phone numbers
- Email addresses
- Payment information
- Database credentials

**Store in:**
- Environment variables
- Secure vault service
- Backend configuration

### 3. Logging & Monitoring
Set up security logging:
```
- Access logs
- Error logs
- Failed login attempts
- Form submission failures
- Unusual traffic patterns
```

### 4. Regular Backups
```bash
# Daily automated backups
0 2 * * * /usr/local/bin/backup-website.sh
```

### 5. Dependency Updates
Check quarterly for:
- Tailwind CSS updates
- External CDN library updates
- Security bulletins

## 🚨 Important: Production Changes Needed

### Before Going Live:

1. **Remove Development Comments**
   - Remove `console.log()` debug statements
   - Remove development notes

2. **Secure Sensitive Data**
   ⚠️ **Current Issue:** Phone number is visible in WhatsApp link
   **Solution:** Move to backend service
   ```javascript
   // Instead of hardcoding
   // href="https://wa.me/2348082495002?text=..."
   
   // Use:
   fetch('/api/contact-link').then(r => r.json())
   ```

3. **Add Error Handling**
   - Implement proper error pages (404, 500, etc.)
   - Never expose system paths or errors to users

4. **Enable Logging**
   - Track form submissions
   - Monitor security headers
   - Alert on suspicious activity

5. **Test Completely**
   - Test all functionality with HTTPS
   - Test on various browsers
   - Test on mobile devices
   - Test with Content Security Policy enabled

## 📊 Performance + Security

The configuration also improves:
- **Gzip Compression**: Reduces page size by 70%
- **Browser Caching**: Faster repeat visits
- **CDN Delivery**: Faster global delivery
- **HTTP/2**: Faster parallel loading

## 🔍 Verification Commands

```bash
# Check HTTPS is enforced
curl -I https://yourdomain.com | grep "Strict-Transport-Security"

# Check security headers
curl -I https://yourdomain.com | grep -i "x-frame\|x-content\|csp"

# Test form submission (sample)
curl -X POST https://yourdomain.com/subscribe \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'

# Check DNS security
dig yourdomain.com +short
```

## 📞 Support & Resources

### Getting Help:
1. **Mozilla Observatory**: Detailed security audit
2. **SecurityHeaders.com**: Real-time header analysis
3. **OWASP**: Web security best practices
4. **DigitalOcean Guides**: Server hardening tutorials

### Keep Learning:
- OWASP Top 10: https://owasp.org/www-project-top-ten/
- Security Checklist: https://www.owasp.org/
- Content Security Policy: https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP

## ✅ Final Checklist Before Launch

- [ ] HTTPS/SSL certificate installed
- [ ] .htaccess or nginx.conf enabled
- [ ] Security headers verified on SecurityHeaders.com
- [ ] SSL rated A+ on SSL Labs
- [ ] All external links use HTTPS
- [ ] No console CSP errors
- [ ] Form validation works
- [ ] Sensitive data removed from frontend
- [ ] Backups enabled
- [ ] Monitoring/logging setup
- [ ] Team trained on security practices

---

**Last Updated:** March 24, 2026
**Status:** Ready for Production ✅
