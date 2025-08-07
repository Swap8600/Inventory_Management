import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Package, 
  TrendingUp, 
  AlertTriangle, 
  DollarSign,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Plus
} from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();

  // Mock data - in a real app, this would come from an API
  const stats = [
    {
      title: 'Total Products',
      value: '1,234',
      change: '+12%',
      changeType: 'increase',
      icon: Package,
      color: 'bg-blue-500'
    },
    {
      title: 'Low Stock Items',
      value: '23',
      change: '+5%',
      changeType: 'increase',
      icon: AlertTriangle,
      color: 'bg-red-500'
    },
    {
      title: 'Total Value',
      value: '45,678', // removed $
      change: '+8%',
      changeType: 'increase',
      icon: DollarSign,
      color: 'bg-green-500'
    },
    {
      title: 'Monthly Sales',
      value: '12,345', // removed $
      change: '-3%',
      changeType: 'decrease',
      icon: TrendingUp,
      color: 'bg-purple-500'
    }
  ];

  const recentProducts = [
    { id: 1, name: 'Laptop Dell XPS 13', category: 'Electronics', stock: 15, price: 1299 },
    { id: 2, name: 'Wireless Mouse', category: 'Electronics', stock: 45, price: 29 },
    { id: 3, name: 'Office Chair', category: 'Furniture', stock: 8, price: 199 },
    { id: 4, name: 'Coffee Mug Set', category: 'Kitchen', stock: 32, price: 24 },
    { id: 5, name: 'Desk Lamp', category: 'Furniture', stock: 12, price: 89 }
  ];

  const handleQuickAction = (action) => {
    switch (action) {
      case 'add-product':
        navigate('/add-product');
        break;
      case 'view-inventory':
        navigate('/inventory');
        break;
      case 'generate-report':
        navigate('/reports');
        break;
      default:
        break;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome to your inventory management dashboard</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <div className="flex items-center mt-2">
                    {stat.changeType === 'increase' ? (
                      <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
                    )}
                    <span className={`text-sm font-medium ${
                      stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">from last month</span>
                  </div>
                </div>
                <div className={`p-3 rounded-full ${stat.color}`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts and Recent Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart Placeholder */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Sales Overview</h3>
            <BarChart3 className="h-5 w-5 text-gray-400" />
          </div>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">Chart component would go here</p>
          </div>
        </div>

        {/* Recent Products */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Products</h3>
            <button 
              onClick={() => navigate('/inventory')}
              className="text-primary-600 hover:text-primary-700 text-sm font-medium"
            >
              View all
            </button>
          </div>
          <div className="space-y-4">
            {recentProducts.map((product) => (
              <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{product.name}</p>
                  <p className="text-sm text-gray-500">{product.category}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{product.price}</p>
                  <p className={`text-sm ${product.stock < 10 ? 'text-red-600' : 'text-gray-500'}`}>
                    {product.stock} in stock
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="btn-primary flex items-center justify-center" onClick={() => handleQuickAction('add-product')}>
            <Plus className="h-4 w-4 mr-2" />
            Add New Product
          </button>
          <button className="btn-secondary flex items-center justify-center" onClick={() => handleQuickAction('view-inventory')}>
            <Package className="h-4 w-4 mr-2" />
            View Inventory
          </button>
          <button className="btn-secondary flex items-center justify-center" onClick={() => handleQuickAction('generate-report')}>
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 