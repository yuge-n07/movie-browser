export interface MovieSummary {
  id: number;
  title: string;
  release_date: string;
  poster_path: string | null;
  vote_average: number;
  overview: string;
}

export interface Genre {
  id: number;
  name: string;
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

export interface Video {
  id: string;
  key: string; // YouTube video id
  site: string; // "YouTube"
  type: string; // "Trailer" | "Teaser" | ...
  official: boolean;
}

export interface MovieDetail extends MovieSummary {
  runtime: number | null;
  genres: Genre[];
  tagline: string | null;
  credits: { cast: CastMember[] };
  videos: { results: Video[] };
}

export interface SearchResponse {
  page: number;
  results: MovieSummary[];
  total_pages: number;
  total_results: number;
}
