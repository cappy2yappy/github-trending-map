import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 3600; // Cache for 1 hour

interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  owner: {
    login: string;
    avatar_url: string;
  };
}

interface ContributorLocation {
  login: string;
  location: string | null;
}

async function fetchTrendingRepos(timeframe: string = 'daily'): Promise<GitHubRepo[]> {
  // GitHub doesn't have a direct "trending" API, so we use search with date filters
  const date = new Date();
  let dateString: string;
  
  if (timeframe === 'daily') {
    date.setDate(date.getDate() - 1);
    dateString = date.toISOString().split('T')[0];
  } else if (timeframe === 'weekly') {
    date.setDate(date.getDate() - 7);
    dateString = date.toISOString().split('T')[0];
  } else {
    date.setMonth(date.getMonth() - 1);
    dateString = date.toISOString().split('T')[0];
  }

  const query = `created:>${dateString} stars:>50`;
  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=50`;

  const response = await fetch(url, {
    headers: {
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'GitHub-Trending-Map',
    },
    next: { revalidate: 3600 }
  });

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status}`);
  }

  const data = await response.json();
  return data.items || [];
}

async function getContributorLocations(repoFullName: string): Promise<ContributorLocation[]> {
  try {
    const url = `https://api.github.com/repos/${repoFullName}/contributors?per_page=10`;
    const response = await fetch(url, {
      headers: {
        'Accept': 'application/vnd.github.v3+json',
        'User-Agent': 'GitHub-Trending-Map',
      },
      next: { revalidate: 86400 } // Cache contributor data for 24h
    });

    if (!response.ok) {
      return [];
    }

    const contributors = await response.json();
    
    // Fetch location for each contributor
    const locations = await Promise.all(
      contributors.slice(0, 5).map(async (contributor: any) => {
        try {
          const userResponse = await fetch(`https://api.github.com/users/${contributor.login}`, {
            headers: {
              'Accept': 'application/vnd.github.v3+json',
              'User-Agent': 'GitHub-Trending-Map',
            },
            next: { revalidate: 86400 }
          });
          const userData = await userResponse.json();
          return {
            login: contributor.login,
            location: userData.location || null
          };
        } catch {
          return { login: contributor.login, location: null };
        }
      })
    );

    return locations.filter(l => l.location);
  } catch (error) {
    console.error('Error fetching contributors:', error);
    return [];
  }
}

// Simple geocoding cache (you'd want a real geocoding service for production)
const locationCoordinates: { [key: string]: { lat: number; lng: number } } = {
  'San Francisco': { lat: 37.7749, lng: -122.4194 },
  'New York': { lat: 40.7128, lng: -74.0060 },
  'London': { lat: 51.5074, lng: -0.1278 },
  'Berlin': { lat: 52.5200, lng: 13.4050 },
  'Paris': { lat: 48.8566, lng: 2.3522 },
  'Tokyo': { lat: 35.6762, lng: 139.6503 },
  'Beijing': { lat: 39.9042, lng: 116.4074 },
  'Shanghai': { lat: 31.2304, lng: 121.4737 },
  'Bangalore': { lat: 12.9716, lng: 77.5946 },
  'Seattle': { lat: 47.6062, lng: -122.3321 },
  'Los Angeles': { lat: 34.0522, lng: -118.2437 },
  'Chicago': { lat: 41.8781, lng: -87.6298 },
  'Boston': { lat: 42.3601, lng: -71.0589 },
  'Austin': { lat: 30.2672, lng: -97.7431 },
  'Toronto': { lat: 43.6532, lng: -79.3832 },
  'Vancouver': { lat: 49.2827, lng: -123.1207 },
  'Amsterdam': { lat: 52.3676, lng: 4.9041 },
  'Stockholm': { lat: 59.3293, lng: 18.0686 },
  'Singapore': { lat: 1.3521, lng: 103.8198 },
  'Sydney': { lat: -33.8688, lng: 151.2093 },
  'Melbourne': { lat: -37.8136, lng: 144.9631 },
  'India': { lat: 20.5937, lng: 78.9629 },
  'USA': { lat: 37.0902, lng: -95.7129 },
  'UK': { lat: 55.3781, lng: -3.4360 },
  'Germany': { lat: 51.1657, lng: 10.4515 },
  'China': { lat: 35.8617, lng: 104.1954 },
  'Japan': { lat: 36.2048, lng: 138.2529 },
  'Canada': { lat: 56.1304, lng: -106.3468 },
  'Brazil': { lat: -14.2350, lng: -51.9253 },
  'Russia': { lat: 61.5240, lng: 105.3188 },
  'France': { lat: 46.2276, lng: 2.2137 },
};

function geocodeLocation(location: string): { lat: number; lng: number } | null {
  const normalized = location.trim();
  
  // Check direct match
  if (locationCoordinates[normalized]) {
    return locationCoordinates[normalized];
  }
  
  // Check partial match
  for (const [city, coords] of Object.entries(locationCoordinates)) {
    if (normalized.toLowerCase().includes(city.toLowerCase())) {
      return coords;
    }
  }
  
  return null;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const timeframe = searchParams.get('timeframe') || 'daily';
    const language = searchParams.get('language');

    let repos = await fetchTrendingRepos(timeframe);

    // Filter by language if specified
    if (language && language !== 'all') {
      repos = repos.filter(repo => 
        repo.language && repo.language.toLowerCase() === language.toLowerCase()
      );
    }

    // Get locations for top repos
    const reposWithLocations = await Promise.all(
      repos.slice(0, 30).map(async (repo) => {
        const locations = await getContributorLocations(repo.full_name);
        const coordinates = locations
          .map(l => l.location ? geocodeLocation(l.location) : null)
          .filter(c => c !== null);

        // Use first valid location or default to San Francisco
        const location = coordinates[0] || { lat: 37.7749, lng: -122.4194 };

        return {
          id: repo.id,
          name: repo.name,
          full_name: repo.full_name,
          description: repo.description,
          url: repo.html_url,
          stars: repo.stargazers_count,
          language: repo.language,
          owner: repo.owner.login,
          avatar: repo.owner.avatar_url,
          location,
          contributorCount: locations.length,
        };
      })
    );

    return NextResponse.json({
      repos: reposWithLocations,
      timestamp: new Date().toISOString(),
      timeframe,
    });
  } catch (error) {
    console.error('Error fetching trending repos:', error);
    return NextResponse.json(
      { error: 'Failed to fetch trending repositories' },
      { status: 500 }
    );
  }
}
