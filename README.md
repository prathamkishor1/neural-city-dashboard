# Neural City Dashboard

Explore city pollution scores in a searchable table and a chart of the first ten cities. The summary shows the number of cities, the average score and the cities at either end of the ranking.

## View the dashboard

Run this command from the repository root and open [localhost:8000](http://localhost:8000).

```bash
python -m http.server 8000 --bind 127.0.0.1
```

The browser fetches [the included CSV](data/city_pollution_score.csv) over HTTP. Opening `index.html` directly can block that request. No Python data processing is needed to view the included data.

## Rebuild the scores

[clean.py](clean.py) drops missing pollutant averages and computes the mean of `pollutant_avg` for each city. Install pandas with `python -m pip install pandas`.

**Check the sort order before replacing the CSV.** [script.js](script.js) treats the first row as the most polluted city and the last as the cleanest. The cleaning script sorts in ascending order. Set `ascending=False` in its `sort_values` call before running it from the data directory.

```bash
cd data
python ../clean.py
```

The dashboard reads city and score by column position. Its Good, Moderate and Poor labels use project-specific cutoffs of 30 and 60.
