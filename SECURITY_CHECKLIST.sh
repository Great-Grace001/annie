#!/usr/bin/env bash
# Security Checklist and Hardening Guide for Shop with Annie Website
# Created: March 24, 2026

echo "🔒 Shop with Annie - Website Security Checklist"
echo "================================================"
echo ""

# Check if running on HTTPS
check_https() {
    echo "✓ HTTPS Configuration"
    echo "  [ ] Enable HTTPS/SSL certificate"
    echo "  [ ] Install valid SSL certificate from trusted CA (Let's Encrypt recommended)"
    echo "  [ ] Set up automatic renewal (every 90 days)"
    echo "  [ ] Configure CSP header for HTTPS"
    echo ""
}

# Server configuration checks
check_server_config() {
    echo "✓ Server Configuration"
    echo "  [ ] Enable .htaccess (Apache) or copy nginx.conf (Nginx)"
    echo "  [ ] Enable mod_headers on Apache"
    echo "  [ ] Enable mod_deflate for compression"
    echo "  [ ] Set proper file permissions (644 for files, 755 for directories)"
    echo "  [ ] Remove server information headers"
    echo ""
}

# PHP/Backend checks
check_backend() {
    echo "✓ Backend Security (if using PHP/backend)"
    echo "  [ ] Implement server-side form validation"
    echo "  [ ] Add CSRF protection to forms"
    echo "  [ ] Implement rate limiting on form submissions"
    echo "  [ ] Never trust client-side validation alone"
    echo "  [ ] Sanitize and escape all output"
    echo "  [ ] Use prepared statements for database queries"
    echo ""
}

# Database security
check_database() {
    echo "✓ Database Security (if applicable)"
    echo "  [ ] Use strong, unique database passwords"
    echo "  [ ] Implement least privilege access for DB users"
    echo "  [ ] Enable query logging for security audit"
    echo "  [ ] Regular database backups"
    echo "  [ ] Never expose database errors to users"
    echo ""
}

# Dependency monitoring
check_dependencies() {
    echo "✓ Third-Party Dependency Management"
    echo "  [ ] Monitor Tailwind CSS CDN for updates"
    echo "  [ ] Monitor Google Fonts CDN for updates"
    echo "  [ ] Monitor Lucide Icons for updates"
    echo "  [ ] Use Subresource Integrity (SRI) for all external resources"
    echo "  [ ] Consider using npm to manage dependencies locally"
    echo ""
}

# Testing and monitoring
check_monitoring() {
    echo "✓ Testing & Monitoring"
    echo "  [ ] Test on Mozilla Observatory (https://observatory.mozilla.org/)"
    echo "  [ ] Test on SecurityHeaders.com"
    echo "  [ ] Test on SSL Labs (if using HTTPS)"
    echo "  [ ] Run OWASP ZAP vulnerability scanner"
    echo "  [ ] Enable error logging (without exposing details)"
    echo "  [ ] Set up security alerts/monitoring"
    echo ""
}

# Content Security
check_content() {
    echo "✓ Content & Data Security"
    echo "  [ ] Don't hardcode sensitive data (API keys, phone numbers) in HTML"
    echo "  [ ] Keep phone number/payment info in backend only"
    echo "  [ ] Implement data encryption for sensitive fields"
    echo "  [ ] Secure WhatsApp/contact integration"
    echo ""
}

# Launch checklist
check_launch() {
    echo "✓ Pre-Launch Checklist"
    echo "  [ ] All external links use HTTPS"
    echo "  [ ] All forms have proper validation"
    echo "  [ ] Security headers are active"
    echo "  [ ] SRI hashes are correct for current CDN versions"
    echo "  [ ] .htaccess or nginx.conf is enabled"
    echo "  [ ] No console errors related to CSP"
    echo "  [ ] Mobile and desktop testing completed"
    echo "  [ ] Security testing completed"
    echo ""
}

# Print all sections
check_https
check_server_config
check_backend
check_database
check_dependencies
check_monitoring
check_content
check_launch

echo "================================================"
echo "📋 Implementation Summary:"
echo "================================================"
echo "1. Update your server configuration:"
echo "   - Apache: Enable .htaccess"
echo "   - Nginx: Copy configuration from nginx.conf"
echo ""
echo "2. Enable HTTPS with SSL certificate"
echo ""
echo "3. Test security headers:"
echo "   - Visit: https://securityheaders.com/"
echo "   - Enter your domain"
echo ""
echo "4. Implement backend form handling:"
echo "   - Validate all inputs server-side"
echo "   - Implement CSRF protection"
echo "   - Add rate limiting"
echo ""
echo "5. Monitor and maintain:"
echo "   - Regular security audits"
echo "   - Keep dependencies updated"
echo "   - Monitor for vulnerabilities"
echo ""
echo "For setup assistance, see: SECURITY.md"
echo "================================================"
