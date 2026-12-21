;; -*- lexical-binding: t; -*-

(TeX-add-style-hook
 "publications"
 (lambda ()
   (LaTeX-add-bibitems
    "chattopadhyay2018control"
    "mukhopadhyay2019performance"
    "bandyopadhyay2022safe"
    "bandyopadhyay2023safe"
    "bandyopadhyay2025lagrangian"
    "bandyopadhyay2025behavioral"
    "dey2026initial"
    "arora2026balancing"
    "bandyopadhyay2026behavioral")
   (LaTeX-add-environments
    '("twocolentry" LaTeX-env-args ["argument"] 1)))
 '(or :bibtex :latex))

