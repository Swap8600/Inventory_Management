import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  Download,
  Calendar,
  Filter,
  FileText,
  FileSpreadsheet,
  FilePdf,
  X
} from 'lucide-react';

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState('inventory');
  const [dateRange, setDateRange] = useState('30');
  const [exportFormat, setExportFormat] = useState('csv');
  const [isExporting, setIsExporting] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    category: 'all',
    stockStatus: 'all',
    dateFrom: '',
    dateTo: ''
  });
  const [detailsModal, setDetailsModal] = useState({ open: false, data: null });

  // Mock data - in a real app, this would come from an API
  const reports = [
    {
      id: 'inventory',
      name: 'Inventory Summary',
      description: 'Overview of current inventory levels',
      icon: BarChart3
    },
    {
      id: 'sales',
      name: 'Sales Report',
      description: 'Sales performance and trends',
      icon: TrendingUp
    },
    {
      id: 'low-stock',
      name: 'Low Stock Alert',
      description: 'Products running low on stock',
      icon: TrendingDown
    }
  ];

  const inventoryData = [
    { category: 'Electronics', total: 234, value: 45678, lowStock: 12 },
    { category: 'Furniture', total: 156, value: 23456, lowStock: 8 },
    { category: 'Kitchen', total: 89, value: 12345, lowStock: 5 },
    { category: 'Office', total: 345, value: 6789, lowStock: 23 },
    { category: 'Clothing', total: 567, value: 8901, lowStock: 34 }
  ];

  const lowStockItems = [
    { name: 'Laptop Dell XPS 13', category: 'Electronics', stock: 3, minStock: 10 },
    { name: 'Office Chair', category: 'Furniture', stock: 2, minStock: 5 },
    { name: 'Bluetooth Headphones', category: 'Electronics', stock: 0, minStock: 15 },
    { name: 'Desk Lamp', category: 'Furniture', stock: 4, minStock: 8 },
    { name: 'Coffee Mug Set', category: 'Kitchen', stock: 6, minStock: 10 }
  ];

  const salesData = [
    { month: 'Jan', sales: 12000, orders: 45 },
    { month: 'Feb', sales: 15000, orders: 52 },
    { month: 'Mar', sales: 18000, orders: 61 },
    { month: 'Apr', sales: 14000, orders: 48 },
    { month: 'May', sales: 22000, orders: 73 },
    { month: 'Jun', sales: 25000, orders: 81 }
  ];

  // Filter data based on selected filters
  const getFilteredData = () => {
    let filteredData = [];

    switch (selectedReport) {
      case 'inventory':
        filteredData = inventoryData.filter(item => {
          if (filters.category !== 'all' && item.category !== filters.category) return false;
          if (filters.stockStatus === 'low' && item.lowStock === 0) return false;
          if (filters.stockStatus === 'out' && item.lowStock > 0) return false;
          return true;
        });
        break;
      case 'low-stock':
        filteredData = lowStockItems.filter(item => {
          if (filters.category !== 'all' && item.category !== filters.category) return false;
          if (filters.stockStatus === 'low' && item.stock > 0) return false;
          if (filters.stockStatus === 'out' && item.stock > 0) return false;
          return true;
        });
        break;
      case 'sales':
        filteredData = salesData;
        break;
      default:
        filteredData = [];
    }

    return filteredData;
  };

  // Export functionality
  const exportReport = async () => {
    setIsExporting(true);
    
    try {
      const data = getFilteredData();
      let content = '';
      let filename = `${selectedReport}_report_${new Date().toISOString().split('T')[0]}`;
      let mimeType = '';

      switch (exportFormat) {
        case 'csv':
          content = convertToCSV(data);
          filename += '.csv';
          mimeType = 'text/csv';
          break;
        case 'json':
          content = JSON.stringify(data, null, 2);
          filename += '.json';
          mimeType = 'application/json';
          break;
        case 'pdf':
          // For PDF, we'll create a simple text representation
          content = convertToText(data);
          filename += '.txt';
          mimeType = 'text/plain';
          break;
        default:
          content = convertToCSV(data);
          filename += '.csv';
          mimeType = 'text/csv';
      }

      // Create and download file
      const blob = new Blob([content], { type: mimeType });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      // Show success message
      alert(`Report exported successfully as ${filename}`);
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  // Convert data to CSV format
  const convertToCSV = (data) => {
    if (data.length === 0) return '';
    
    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => headers.map(header => `"${row[header]}"`).join(','))
    ].join('\n');
    
    return csvContent;
  };

  // Convert data to text format
  const convertToText = (data) => {
    if (data.length === 0) return 'No data available';
    
    const headers = Object.keys(data[0]);
    const textContent = [
      `${selectedReport.toUpperCase()} REPORT`,
      `Generated on: ${new Date().toLocaleDateString()}`,
      `Date Range: ${dateRange} days`,
      '',
      headers.join('\t'),
      ...data.map(row => headers.map(header => row[header]).join('\t'))
    ].join('\n');
    
    return textContent;
  };

  const renderReportContent = () => {
    const filteredData = getFilteredData();

    switch (selectedReport) {
      case 'inventory':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Inventory Summary</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Products</span>
                    <span className="font-semibold">{filteredData.reduce((sum, item) => sum + item.total, 0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Value</span>
                    <span className="font-semibold">${filteredData.reduce((sum, item) => sum + item.value, 0).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Low Stock Items</span>
                    <span className="font-semibold text-red-600">{filteredData.reduce((sum, item) => sum + item.lowStock, 0)}</span>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Category Breakdown</h3>
                <div className="space-y-3">
                  {filteredData.map((item, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">{item.category}</span>
                      <div className="text-right">
                        <div className="font-semibold">{item.total}</div>
                        <div className="text-xs text-gray-500">${item.value.toLocaleString()}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Export Options</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Export Format
                    </label>
                    <select
                      value={exportFormat}
                      onChange={(e) => setExportFormat(e.target.value)}
                      className="input-field"
                    >
                      <option value="csv">CSV</option>
                      <option value="json">JSON</option>
                      <option value="pdf">Text</option>
                    </select>
                  </div>
                  <button
                    onClick={exportReport}
                    disabled={isExporting}
                    className="w-full btn-primary flex items-center justify-center"
                  >
                    {isExporting ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    ) : (
                      <>
                        <Download className="h-4 w-4 mr-2" />
                        Export Report
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Inventory by Category</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="table-header">Category</th>
                      <th className="table-header">Total Items</th>
                      <th className="table-header">Total Value</th>
                      <th className="table-header">Low Stock</th>
                      <th className="table-header">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredData.map((item, index) => (
                      <tr key={index}>
                        <td className="table-cell font-medium">{item.category}</td>
                        <td className="table-cell">{item.total}</td>
                        <td className="table-cell">${item.value.toLocaleString()}</td>
                        <td className="table-cell">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            item.lowStock > 0 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                          }`}>
                            {item.lowStock}
                          </span>
                        </td>
                        <td className="table-cell">
                          <button className="text-primary-600 hover:text-primary-700 text-sm font-medium" onClick={() => setDetailsModal({ open: true, data: item })}>
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'low-stock':
        return (
          <div className="space-y-6">
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Low Stock Items</h3>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">Last updated: {new Date().toLocaleDateString()}</span>
                  <button
                    onClick={exportReport}
                    disabled={isExporting}
                    className="btn-primary flex items-center"
                  >
                    {isExporting ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    ) : (
                      <>
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </>
                    )}
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="table-header">Product Name</th>
                      <th className="table-header">Category</th>
                      <th className="table-header">Current Stock</th>
                      <th className="table-header">Minimum Stock</th>
                      <th className="table-header">Status</th>
                      <th className="table-header">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredData.map((item, index) => (
                      <tr key={index}>
                        <td className="table-cell font-medium">{item.name}</td>
                        <td className="table-cell">{item.category}</td>
                        <td className="table-cell">{item.stock}</td>
                        <td className="table-cell">{item.minStock}</td>
                        <td className="table-cell">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            item.stock === 0 ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {item.stock === 0 ? 'Out of Stock' : 'Low Stock'}
                          </span>
                        </td>
                        <td className="table-cell">
                          <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                            Reorder
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'sales':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Sales Overview</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Sales (6 months)</span>
                    <span className="font-semibold">${filteredData.reduce((sum, item) => sum + item.sales, 0).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Orders</span>
                    <span className="font-semibold">{filteredData.reduce((sum, item) => sum + item.orders, 0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Average Order Value</span>
                    <span className="font-semibold">${(filteredData.reduce((sum, item) => sum + item.sales, 0) / filteredData.reduce((sum, item) => sum + item.orders, 0)).toFixed(0)}</span>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Export Options</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Export Format
                    </label>
                    <select
                      value={exportFormat}
                      onChange={(e) => setExportFormat(e.target.value)}
                      className="input-field"
                    >
                      <option value="csv">CSV</option>
                      <option value="json">JSON</option>
                      <option value="pdf">Text</option>
                    </select>
                  </div>
                  <button
                    onClick={exportReport}
                    disabled={isExporting}
                    className="w-full btn-primary flex items-center justify-center"
                  >
                    {isExporting ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    ) : (
                      <>
                        <Download className="h-4 w-4 mr-2" />
                        Export Sales Report
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Sales</h3>
              <div className="space-y-3">
                {filteredData.map((item, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">{item.month}</span>
                    <div className="text-right">
                      <div className="font-semibold">${item.sales.toLocaleString()}</div>
                      <div className="text-xs text-gray-500">{item.orders} orders</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Sales Chart</h3>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Sales chart would be displayed here</p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
        <p className="text-gray-600 mt-2">Generate and view inventory reports</p>
      </div>

      {/* Report Selection */}
      <div className="card">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex space-x-4">
            {reports.map((report) => {
              const Icon = report.icon;
              return (
                <button
                  key={report.id}
                  onClick={() => setSelectedReport(report.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors duration-200 ${
                    selectedReport === report.id
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="font-medium">{report.name}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="input-field w-auto"
              >
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
                <option value="365">Last year</option>
              </select>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary flex items-center"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </button>
          </div>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Filter Options</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={filters.category}
                  onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                  className="input-field"
                >
                  <option value="all">All Categories</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Furniture">Furniture</option>
                  <option value="Kitchen">Kitchen</option>
                  <option value="Office">Office</option>
                  <option value="Clothing">Clothing</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Stock Status
                </label>
                <select
                  value={filters.stockStatus}
                  onChange={(e) => setFilters({ ...filters, stockStatus: e.target.value })}
                  className="input-field"
                >
                  <option value="all">All Items</option>
                  <option value="low">Low Stock</option>
                  <option value="out">Out of Stock</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date From
                </label>
                <input
                  type="date"
                  value={filters.dateFrom}
                  onChange={(e) => setFilters({ ...filters, dateFrom: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date To
                </label>
                <input
                  type="date"
                  value={filters.dateTo}
                  onChange={(e) => setFilters({ ...filters, dateTo: e.target.value })}
                  className="input-field"
                />
              </div>
            </div>
            <div className="mt-4 flex space-x-3">
              <button
                onClick={() => setFilters({
                  category: 'all',
                  stockStatus: 'all',
                  dateFrom: '',
                  dateTo: ''
                })}
                className="btn-secondary"
              >
                Clear Filters
              </button>
              <button
                onClick={() => setShowFilters(false)}
                className="btn-primary"
              >
                Apply Filters
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Report Content */}
      {renderReportContent()}

      {/* Details Modal */}
      {detailsModal.open && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Category Details</h3>
              <button onClick={() => setDetailsModal({ open: false, data: null })} className="text-gray-400 hover:text-gray-600">
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-2">
              <div><span className="font-medium">Category:</span> {detailsModal.data.category}</div>
              <div><span className="font-medium">Total Items:</span> {detailsModal.data.total}</div>
              <div><span className="font-medium">Total Value:</span> ${detailsModal.data.value.toLocaleString()}</div>
              <div><span className="font-medium">Low Stock:</span> {detailsModal.data.lowStock}</div>
            </div>
            <div className="flex justify-end pt-4">
              <button onClick={() => setDetailsModal({ open: false, data: null })} className="btn-secondary">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports; 