# Politica de securitate

Site static (GitHub Pages), fără cookie-uri, fără urmărire, fără scripturi terțe.

**Raportare vulnerabilități:** scrie la alexio@trom.tf sau deschide un *Security advisory* privat în depozit. Vezi și `/.well-known/security.txt`.

Măsuri aplicate: CSP cu hash SHA-256 pentru scripturi (`scripts/verify-security.mjs` oprește publicarea la regresii), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, politică de referrer, fără handlere inline, linkuri externe cu `rel=noopener`, permisiuni minime în fluxul de publicare, actualizări automate Dependabot.
