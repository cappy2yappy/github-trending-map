# GitHub Trending Map 🗺️

**Live Demo:** [Coming soon - Vercel deployment pending]

Visualize trending GitHub repositories by contributor location in real-time.

## Features

- **Interactive Map:** See trending repos plotted by where contributors are located
- **Real-Time Data:** Fetches latest trending repos from GitHub API
- **Filters:**
  - Timeframe: Today, This Week, This Month
  - Language: JavaScript, TypeScript, Python, Go, Rust, Java, C++, Ruby, PHP, and more
- **Rich Popups:** Click any marker to see:
  - Repo name and owner
  - Description
  - Star count
  - Primary language
  - Direct link to GitHub
- **Responsive Design:** Works on desktop and mobile
- **Auto-updating:** Data refreshes every hour

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Map:** Leaflet + React Leaflet
- **Styling:** Tailwind CSS
- **API:** GitHub REST API
- **Deployment:** Vercel

## How It Works

1. **GitHub API:** Fetches trending repos using search API filtered by creation date and star count
2. **Contributor Locations:** Pulls top contributors for each repo and geocodes their locations
3. **Mapping:** Uses Leaflet to plot repos on an interactive world map
4. **Caching:** API responses cached for 1 hour to stay within rate limits

## Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## Deploy to Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/cappy2yappy/github-trending-map)

### Manual Deploy

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## Revenue Potential

### Monetization Strategies

1. **Sponsored Repos** - Companies pay $50-200/week to feature their repo
2. **API Access** - Historical trending data API at $29/mo (target: 50 users = $1,450/mo)
3. **Premium Features:**
   - Custom alerts ("notify me when X language trends")
   - Advanced filters (framework, company, team size)
   - Export trending reports
   - Historical trend analysis
4. **Job Board** - "Hire contributors from trending repos" at $99/post
5. **Newsletter** - Weekly trending roundup with sponsor slots at $500/week

**Conservative Year 1:** $3K-5K/month

## Marketing Launch Plan

### Week 1: Launch
- Post on HackerNews (Show HN: GitHub Trending Map)
- Submit to ProductHunt
- Share on r/programming, r/webdev, r/github
- Tweet with screenshots

### Week 2-4: Growth
- Reach out to tech influencers on Twitter
- Write blog post: "What the GitHub trending map reveals about global development"
- Submit to newsletters (Hacker Newsletter, JavaScript Weekly, etc.)

### Month 2: Monetization
- Add "Sponsor a Repo" feature
- Start newsletter (collect emails from day 1)
- Launch API access (freemium model)

### Month 3: Scale
- Job board feature
- Advanced filters
- Mobile app (React Native using same codebase)

## Future Features

- [ ] Filter by organization/company
- [ ] "My repos" - highlight repos you've starred/contributed to
- [ ] Heatmap mode (density of trending activity)
- [ ] Time-lapse (watch trending repos over time)
- [ ] GitHub OAuth (personalized experience)
- [ ] Trending developers (not just repos)
- [ ] Compare: This week vs last week trending
- [ ] Mobile app
- [ ] Browser extension
- [ ] Slack/Discord bot notifications

## Why This Will Go Viral

1. **Built-in Audience:** 100M+ developers on GitHub
2. **Natural Discovery:** Devs love sharing cool visualizations
3. **Screenshot-Worthy:** Beautiful map = easy to share on Twitter
4. **Low Competition:** No good visualization tool exists for GitHub trending
5. **SEO Gold:** "GitHub trending" gets massive search volume
6. **Network Effects:** "My repo is trending!" → screenshot → viral loop

## License

MIT

## Built By

[Laibyrinth](https://laibyrinth.com) - AI training and development

---

**Star this repo if you find it useful!** ⭐
