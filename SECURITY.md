# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 0.1.x   | :white_check_mark: |

## Reporting a Vulnerability

We take the security of ElevateCover seriously. If you believe you have found a security vulnerability, please report it to us as described below.

### How to Report

**Please do not report security vulnerabilities through public GitHub issues.**

Instead, please report them via GitHub's private vulnerability reporting feature:

1. Go to the [Security Advisories](https://github.com/AungMyoKyaw/elevate-cover/security/advisories) page
2. Click "Report a vulnerability"
3. Fill out the form with details about the vulnerability

### What to Include

Please include the following information:

- Type of issue (e.g., buffer overflow, SQL injection, cross-site scripting, etc.)
- Full paths of source file(s) related to the manifestation of the issue
- The location of the affected source code (tag/branch/commit or direct URL)
- Any special configuration required to reproduce the issue
- Step-by-step instructions to reproduce the issue
- Proof-of-concept or exploit code (if possible)
- Impact of the issue, including how an attacker might exploit it

### Response Timeline

- We will acknowledge your email within 48 hours
- We will send a more detailed response within 96 hours indicating the next steps
- We will keep you informed of the progress towards a fix

### Disclosure Policy

- Please do not disclose the vulnerability publicly until a fix has been released
- We will credit you in the security advisory (unless you prefer to remain anonymous)

## Security Best Practices

This application follows these security practices:

- **Client-side Processing**: All image generation happens in the browser
- **No Data Storage**: We do not store or transmit user designs
- **Content Security Policy**: Strict CSP headers are enforced
- **HTTPS Only**: All connections are encrypted
- **Dependency Scanning**: Regular security audits of dependencies

Thank you for helping keep ElevateCover and our users safe!
