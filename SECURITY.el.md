# Πολιτική ασφάλειας

[English](SECURITY.en.md) · [Română](SECURITY.md) · [Français](SECURITY.fr.md) · [Italiano](SECURITY.it.md) · [Español](SECURITY.es.md) · [Português](SECURITY.pt.md) · [Deutsch](SECURITY.de.md) · [Magyar](SECURITY.hu.md) · [Українська](SECURITY.uk.md) · [Romani čhib](SECURITY.rmy.md) · [Türkçe](SECURITY.tr.md) · [Qırımtatarca](SECURITY.crh.md) · [Русский](SECURITY.ru.md) · [Српски](SECURITY.sr.md) · [Slovenčina](SECURITY.sk.md) · [Български](SECURITY.bg.md) · [Hrvatski](SECURITY.hr.md) · **Ελληνικά** · [ייִדיש](SECURITY.yi.md) · [Čeština](SECURITY.cs.md) · [Polski](SECURITY.pl.md) · [Հայերեն](SECURITY.hy.md) · [Русиньскый язык](SECURITY.rue.md) · [Shqip](SECURITY.sq.md) · [Македонски](SECURITY.mk.md) · [Esperanto](SECURITY.eo.md) · [Latina](SECURITY.la.md) · [日本語](SECURITY.ja.md) · [한국어](SECURITY.ko.md) · [中文](SECURITY.zh.md)

Στατικός ιστότοπος (GitHub Pages), χωρίς cookies, χωρίς παρακολούθηση, χωρίς σκριπτ τρίτων.

**Αναφορά ευπαθειών:** γράψτε στο alexio@trom.tf ή ανοίξτε ένα ιδιωτικό *Security advisory* στο αποθετήριο. Δείτε επίσης το `/.well-known/security.txt`.

Μέτρα που εφαρμόζονται: CSP με κατακερματισμό SHA-256 για τα σκριπτ (το `scripts/verify-security.mjs` σταματά τη δημοσίευση σε περίπτωση παλινδρομήσεων), `base-uri 'none'`, `form-action 'none'`, `upgrade-insecure-requests`, πολιτική referrer, χωρίς inline χειριστές, εξωτερικοί σύνδεσμοι με `rel=noopener`, ελάχιστα δικαιώματα στη ροή δημοσίευσης, αυτόματες ενημερώσεις Dependabot.
