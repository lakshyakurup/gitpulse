-- gitpulse - Pure functional metrics ranking (Haskell)

module Main where

data RepoStats = RepoStats
  { name       :: String
  , stars      :: Int
  , forks      :: Int
  , openIssues :: Int
  } deriving (Show)

engagement :: RepoStats -> Double
engagement r =
  fromIntegral (stars r) * 1.5
  + fromIntegral (forks r) * 2.0
  - fromIntegral (openIssues r) * 0.3

rankRepos :: [RepoStats] -> [RepoStats]
rankRepos = reverse . sortOn engagement
  where
    sortOn f = foldr insert []
      where
        insert x [] = [x]
        insert x (y:ys)
          | f x <= f y = x : y : ys
          | otherwise  = y : insert x ys

main :: IO ()
main = do
  let sample =
        [ RepoStats "gitpulse" 12 3 1
        , RepoStats "awesome-dashboard" 45 8 4
        , RepoStats "telemetry-kit" 7 1 0
        ]
  mapM_ (\r -> putStrLn $ name r ++ " score=" ++ show (engagement r))
        (rankRepos sample)
