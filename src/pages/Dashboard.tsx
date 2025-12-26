import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Video, 
  FileText, 
  Sparkles, 
  TrendingUp, 
  Clock, 
  Play,
  Plus,
  ArrowUpRight,
  Eye
} from 'lucide-react';

const stats = [
  { label: 'Total Videos', value: '24', icon: Video, change: '+3 this week', trend: 'up' },
  { label: 'Documents', value: '18', icon: FileText, change: '+5 this week', trend: 'up' },
  { label: 'AI Enhancements', value: '156', icon: Sparkles, change: '+12 today', trend: 'up' },
  { label: 'Total Views', value: '2.4k', icon: Eye, change: '+18% vs last week', trend: 'up' },
];

const recentVideos = [
  { id: 1, title: 'Product Onboarding Flow', duration: '3:24', views: 234, status: 'published', createdAt: '2 hours ago' },
  { id: 2, title: 'Feature Announcement Q4', duration: '2:15', views: 156, status: 'processing', createdAt: '5 hours ago' },
  { id: 3, title: 'Sales Demo Template', duration: '5:42', views: 89, status: 'published', createdAt: '1 day ago' },
  { id: 4, title: 'Customer Support Guide', duration: '4:18', views: 312, status: 'published', createdAt: '2 days ago' },
];

const quickActions = [
  { label: 'Record Screen', icon: Video, href: '/dashboard/create?type=record', color: 'from-blue-500 to-cyan-500' },
  { label: 'Upload Video', icon: Plus, href: '/dashboard/create?type=upload', color: 'from-primary to-accent' },
  { label: 'Create Doc', icon: FileText, href: '/dashboard/create?type=doc', color: 'from-emerald-500 to-teal-500' },
];

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, John</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening with your content.</p>
        </div>
        <Button variant="hero" asChild>
          <Link to="/dashboard/create">
            <Sparkles className="w-4 h-4 mr-2" />
            Create New Video
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-gradient-hero flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="flex items-center gap-1 text-sm text-emerald-600">
                  <TrendingUp className="w-4 h-4" />
                  <span>{stat.change}</span>
                </div>
              </div>
              <div className="mt-4">
                <div className="text-3xl font-bold">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-4">
        {quickActions.map((action) => (
          <Link 
            key={action.label} 
            to={action.href}
            className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 hover:shadow-lg transition-all hover:border-primary/30"
          >
            <div className={`absolute inset-0 bg-gradient-to-r ${action.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${action.color} flex items-center justify-center mb-4`}>
              <action.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg mb-1">{action.label}</h3>
            <p className="text-sm text-muted-foreground">
              {action.label === 'Record Screen' && 'Capture your screen and let AI enhance it'}
              {action.label === 'Upload Video' && 'Upload existing recordings for AI processing'}
              {action.label === 'Create Doc' && 'Generate documentation from your videos'}
            </p>
            <ArrowUpRight className="absolute top-6 right-6 w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </Link>
        ))}
      </div>

      {/* Recent Videos */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Videos</CardTitle>
            <CardDescription>Your latest video projects</CardDescription>
          </div>
          <Button variant="outline" asChild>
            <Link to="/dashboard/videos">View all</Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentVideos.map((video) => (
              <div 
                key={video.id}
                className="flex items-center gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors group"
              >
                {/* Thumbnail */}
                <div className="relative w-32 h-20 rounded-lg bg-muted flex items-center justify-center overflow-hidden shrink-0">
                  <Play className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
                  <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-foreground/80 text-background text-xs rounded">
                    {video.duration}
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium truncate">{video.title}</h4>
                  <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {video.views} views
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {video.createdAt}
                    </span>
                  </div>
                </div>

                {/* Status */}
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  video.status === 'published' 
                    ? 'bg-emerald-500/10 text-emerald-600' 
                    : 'bg-yellow-500/10 text-yellow-600'
                }`}>
                  {video.status}
                </div>

                {/* Actions */}
                <Button variant="ghost" size="sm" asChild>
                  <Link to={`/dashboard/videos/${video.id}`}>
                    Edit
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
