# E-mailsjablonen portaal (Supabase Auth)

Plak per sjabloon het **onderwerp** en de **HTML** in Supabase → Authentication → Emails → Templates.

| Supabase-sjabloon | Bestand | Onderwerp |
|---|---|---|
| Invite user | `invite.html` | Uitnodiging voor het portaal van Verbind&GO |
| Reset password | `recovery.html` | Nieuw wachtwoord instellen |
| Magic link | `magic_link.html` | Uw inloglink voor het portaal |
| Confirm signup | `confirmation.html` | Bevestig uw e-mailadres |
| Change email address | `email_change.html` | Bevestig uw nieuwe e-mailadres |
| Reauthentication | `reauthentication.html` | Uw beveiligingscode |

De teksten zijn op A2/B1-niveau en noemen geen persoonsgegevens behalve wat Supabase zelf invult.

## Beveiligingsmeldingen (Security)

Zet deze aan in Supabase en plak de tekst.

| Supabase-melding | Bestand | Onderwerp |
|---|---|---|
| Password changed | `password_changed.html` | Uw wachtwoord is gewijzigd |
| Email address changed | `email_changed.html` | Uw e-mailadres is gewijzigd |
| MFA method added | `mfa_added.html` | Tweestapsverificatie toegevoegd |
| MFA method removed | `mfa_removed.html` | Tweestapsverificatie verwijderd |
| Sign-in method linked | `identity_linked.html` | Nieuwe manier van inloggen toegevoegd |
| Sign-in method removed | `identity_unlinked.html` | Manier van inloggen verwijderd |

Phone number changed: uit laten (het portaal gebruikt geen telefoonnummer om in te loggen).
