import pandas as pd

df = pd.read_csv("3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69.csv")

df = df.dropna(subset=["pollutant_avg"])

city_scores = (
    df.groupby("city")["pollutant_avg"]
      .mean()
      .reset_index()
)

city_scores = city_scores.sort_values(
    by="pollutant_avg"
)

city_scores.to_csv(
    "city_pollution_score.csv",
    index=False
)

print(city_scores.head())