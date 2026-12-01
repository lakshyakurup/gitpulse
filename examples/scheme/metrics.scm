;; gitpulse - Metrics example in Scheme (Racket / Guile compatible)

(define (make-repo name stars forks issues)
  (list name stars forks issues))

(define (repo-name r) (car r))
(define (repo-stars r) (cadr r))
(define (repo-forks r) (caddr r))
(define (repo-issues r) (cadddr r))

(define (engagement r)
  (- (+ (* (repo-stars r) 1.5)
        (* (repo-forks r) 2.0))
     (* (repo-issues r) 0.3)))

(define sample
  (list (make-repo "gitpulse" 12 3 1)
        (make-repo "awesome-dashboard" 45 8 4)
        (make-repo "telemetry-kit" 7 1 0)))

(define (rank repos)
  (sort repos (lambda (a b) (> (engagement a) (engagement b)))))

(for-each
 (lambda (r)
   (display (repo-name r))
   (display " score=")
   (display (engagement r))
   (newline))
 (rank sample))
