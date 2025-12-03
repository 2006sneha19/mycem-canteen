import { Link } from 'react-router-dom';
import { PlusCircle, ListOrdered, ClipboardList, TrendingUp, Users, Package } from 'lucide-react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

/**
 * Admin dashboard home page with quick action cards.
 */
const AdminDashboard = () => {
  const quickActions = [
    {
      title: 'Add New Item',
      description: 'Add a new food item to the menu',
      icon: PlusCircle,
      href: '/admin/add-item',
      color: 'text-canteen-green',
      bgColor: 'bg-canteen-green/10',
    },
    {
      title: 'Manage Items',
      description: 'Edit, delete, or update menu items',
      icon: ListOrdered,
      href: '/admin/manage-items',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      title: 'View Orders',
      description: 'Check and manage customer orders',
      icon: ClipboardList,
      href: '/admin/orders',
      color: 'text-canteen-brown',
      bgColor: 'bg-canteen-yellow/20',
    },
  ];

  const stats = [
    { label: 'Total Orders Today', value: '24', icon: Package, change: '+12%' },
    { label: 'Active Menu Items', value: '18', icon: ListOrdered, change: '+2' },
    { label: 'Students Served', value: '156', icon: Users, change: '+8%' },
  ];

  return (
    <AdminLayout>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">
          Welcome back, Admin! 👋
        </h1>
        <p className="text-muted-foreground">
          Here's what's happening with your canteen today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label} className="hover:shadow-medium transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="font-display text-3xl font-bold text-foreground mt-1">
                    {stat.value}
                  </p>
                  <div className="flex items-center gap-1 mt-2 text-canteen-green text-sm">
                    <TrendingUp className="h-4 w-4" />
                    {stat.change}
                  </div>
                </div>
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <h2 className="font-display text-xl font-semibold text-foreground mb-4">
        Quick Actions
      </h2>
      <div className="grid sm:grid-cols-3 gap-6">
        {quickActions.map((action) => (
          <Link key={action.href} to={action.href}>
            <Card className="h-full hover:shadow-large hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
              <CardHeader>
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${action.bgColor} ${action.color} mb-2 group-hover:scale-110 transition-transform`}>
                  <action.icon className="h-6 w-6" />
                </div>
                <CardTitle className="font-display">{action.title}</CardTitle>
                <CardDescription>{action.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  Go to {action.title}
                </Button>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Recent Activity */}
      <h2 className="font-display text-xl font-semibold text-foreground mt-8 mb-4">
        Recent Activity
      </h2>
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            {[
              { time: '2 min ago', text: 'New order #24 placed by Rahul' },
              { time: '15 min ago', text: 'Order #23 marked as Completed' },
              { time: '30 min ago', text: 'New item "Veg Sandwich" added to menu' },
              { time: '1 hour ago', text: 'Order #22 collected' },
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center gap-4 py-2 border-b border-border last:border-0"
              >
                <div className="h-2 w-2 rounded-full bg-primary" />
                <div className="flex-1">
                  <p className="text-sm text-foreground">{activity.text}</p>
                </div>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </AdminLayout>
  );
};

export default AdminDashboard;
