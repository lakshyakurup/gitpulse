% gitpulse - Logic programming metrics ranking (Prolog)

% Facts
repo(gitpulse, 12, 3, 1).
repo(awesome_dashboard, 45, 8, 4).
repo(telemetry_kit, 7, 1, 0).

% Engagement score rule
engagement(Name, Score) :-
    repo(Name, Stars, Forks, Issues),
    Score is Stars * 1.5 + Forks * 2.0 - Issues * 0.3.

% Find the best repo
best_repo(Name, Score) :-
    engagement(Name, Score),
    \+ (engagement(_, S2), S2 > Score).

% Query example:
% ?- best_repo(N, S).
