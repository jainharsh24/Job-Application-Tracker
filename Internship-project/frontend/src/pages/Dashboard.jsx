import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { getApplications, createApplication, updateApplication , deleteApplication} from "../api/applicationApi";
import {
    PieChart, Pie, Cell,
    BarChart, Bar,
    XAxis, YAxis,
    Tooltip, Legend,
    CartesianGrid, ResponsiveContainer
} from "recharts";
import toast from "react-hot-toast";




function Dashboard() {

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);    

    const { logout } = useAuth();
    const navigate = useNavigate();
    const [applications, setApplications] = useState([]);

    const fetchApplications = async () => {
        setLoading(true);
        try {
            const response = await getApplications();
            setApplications(response.data);
        } catch (error) {
            toast.error("Failed to load applications");
        }finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const [company, setCompany] = useState("");
    const [role, setRole] = useState("");
    const [status, setStatus] = useState("Applied");

    const handleAddApplication = async (e) => {
        e.preventDefault();

        if (submitting) return;
        setSubmitting(true);

        try {
            const data = { company, role, status };

            if (editingId) {
                await updateApplication(editingId, data);
                toast.success("Application updated successfully");
            } else {
                await createApplication(data);
                toast.success("Application added successfully");
            }

            setCompany("");
            setRole("");
            setStatus("Applied");
            setEditingId(null);

            await fetchApplications();

        } catch (error) {
            toast.error(error.response?.data?.message || "Operation failed");
        }finally{
            setSubmitting(false);
        }
    };

    const [editingId, setEditingId] = useState(null);
    const handleEdit = (app) => {
        setEditingId(app._id);
        setCompany(app.company);
        setRole(app.role);
        setStatus(app.status);
        window.scrollTo({
            top: 300,
            behavior: "smooth"
        });
    };

    const handleDelete = async (id) => {
        console.log("Deleting ID:", id);
        if (!window.confirm("Delete this application?")) {
            return;
        }

        try {
            await deleteApplication(id);

            toast.success("Application deleted successfully");

            if (editingId === id) {
                setEditingId(null);
                setCompany("");
                setRole("");
                setStatus("Applied");
            }

            await fetchApplications();

        } catch (error) {
            toast.error(error.response?.data?.message || "Delete failed");
        }
    };


    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [sortBy, setSortBy] = useState("newest");

    const filteredApplications = applications
    .filter((app) => {
        const matchesSearch =
            app.company.toLowerCase().includes(search.toLowerCase()) ||
            app.role.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === "All" || app.status === statusFilter;

        return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
        if (sortBy === "newest") {
            return new Date(b.createdAt) - new Date(a.createdAt);
        }

        if (sortBy === "oldest") {
            return new Date(a.createdAt) - new Date(b.createdAt);
        }

        return a.company.localeCompare(b.company);
    });

    const totalApplications = applications.length;

    const appliedCount = applications.filter(
        (app) => app.status === "Applied"
    ).length;

    const interviewCount = applications.filter(
        (app) => app.status === "Interview"
    ).length;

    const offerCount = applications.filter(
        (app) => app.status === "Offer"
    ).length;

    const rejectedCount = applications.filter(
        (app) => app.status === "Rejected"
    ).length;

    const offerRate = totalApplications === 0
    ? 0 : ((offerCount / totalApplications) * 100).toFixed(1);

    const statusColors = {
        Applied: "bg-blue-100 text-blue-700",
        Interview: "bg-amber-100 text-amber-700",
        Offer: "bg-green-100 text-green-700",
        Rejected: "bg-red-100 text-red-700"
    };

    const chartData = [
        { name: "Applied", value: appliedCount },
        { name: "Interview", value: interviewCount },
        { name: "Offer", value: offerCount },
        { name: "Rejected", value: rejectedCount }
    ];

    const COLORS = ["#3b82f6", "#f59e0b", "#22c55e", "#ef4444"];


    return (
        <div className="min-h-screen bg-slate-100 text-slate-900">
            <nav className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">ApplyTrack</h1>
                    <p className="text-sm text-slate-400">
                        Internship Application Tracker
                    </p>
                </div>

                <button
                    onClick={handleLogout}
                    className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
                >
                    Logout
                </button>
            </nav>

            <main className="max-w-7xl mx-auto p-3 sm:p-6 space-y-6">
                <section>
                    <h2 className="text-xl font-semibold mb-4">
                        Application Statistics
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {[
                            { label: "Total Applications", value: totalApplications, color: "text-slate-900" },
                            { label: "Applied", value: appliedCount, color: "text-blue-600" },
                            { label: "Interviews", value: interviewCount, color: "text-amber-500" },
                            { label: "Offers", value: offerCount, color: "text-green-600" },
                            { label: "Rejected", value: rejectedCount, color: "text-red-600" },
                            { label: "Offer Rate", value: `${offerRate}%`, color: "text-purple-600" }
                        ].map((item) => (
                            <div
                                key={item.label}
                                className="bg-white rounded-xl shadow-sm border border-slate-200 p-5"
                            >
                                <p className="text-sm text-slate-500">
                                    {item.label}
                                </p>

                                <h3 className={`text-3xl font-bold mt-2 ${item.color}`}>
                                    {item.value}
                                </h3>
                            </div>
                        ))}

                    </div>
                </section>

                <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* Pie Chart */}
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 min-w-0">

        <h2 className="text-lg font-semibold mb-4">
            Application Distribution
        </h2>

        <ResponsiveContainer width="100%" height={280}>
            <PieChart>
                <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={3}
                >
                    {chartData.map((entry, index) => (
                        <Cell
                            key={entry.name}
                            fill={COLORS[index]}
                        />
                    ))}
                </Pie>

                <Tooltip />
                <Legend />
            </PieChart>
        </ResponsiveContainer>
                    </div>

                    {/* Bar Chart */}
                    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 min-w-0">

                        <h2 className="text-lg font-semibold mb-4">
                            Application Comparison
                        </h2>

                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis allowDecimals={false} />
                                <Tooltip />

                                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                                    {chartData.map((entry, index) => (
                                        <Cell
                                            key={entry.name}
                                            fill={COLORS[index]}
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                </section>

                <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <h2 className="text-xl font-semibold mb-5">{
                    editingId ? "Edit Application" : "Add Application"}
                    </h2>

                    <form onSubmit={handleAddApplication}
                    className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <input
                            type="text"
                            placeholder="Company name"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            className="border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
                            required
                        />

                        <input
                            type="text"
                            placeholder="Job role"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className="border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
                            required
                        />

                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="border border-slate-300 rounded-lg px-4 py-3 bg-white"
                        >
                            <option value="Applied">Applied</option>
                            <option value="Interview">Interview</option>
                            <option value="Offer">Offer</option>
                            <option value="Rejected">Rejected</option>
                        </select>

                        <button
                            type="submit"
                            disabled={submitting}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg px-4 py-3 transition-colors"
                        >{submitting
                            ? "Saving..."
                            : editingId
                                ? "Update Application"
                                : "Add Application"}
                        </button>

                        {editingId && (
                            <button type="button"
                                    onClick={() => {
                                    setEditingId(null);
                                    setCompany("");
                                    setRole("");
                                    setStatus("Applied");
                                }}
                                className="bg-slate-200 hover:bg-slate-300 rounded-lg px-4 py-3"
                            >
                                Cancel Edit
                            </button>
                        )}

                    </form>
                </section>

                {loading && (
                    <p className="text-center text-blue-600 animate-pulse py-4">
                        Loading applications...
                    </p>
                )}

                <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                    <h2 className="text-xl font-semibold mb-4">
                        My Applications</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <input
                            type="text"
                            placeholder="Search company or role..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
                        />

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="border border-slate-300 rounded-lg px-4 py-3 bg-white"
                        >
                            <option value="All">All Statuses</option>
                            <option value="Applied">Applied</option>
                            <option value="Interview">Interview</option>
                            <option value="Offer">Offer</option>
                            <option value="Rejected">Rejected</option>
                        </select>

                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="border border-slate-300 rounded-lg px-4 py-3 bg-white"
                        >
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                            <option value="company">Company A-Z</option>
                        </select>
                    </div>

                    <p className="text-sm text-slate-500 mt-4">
                    Showing {filteredApplications.length} of {applications.length} applications
                    </p>
                </section>    

                <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">

                            <thead className="bg-slate-50 text-slate-600 text-sm">
                                <tr>
                                    <th className="p-4">Company</th>
                                    <th className="p-4">Job Role</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredApplications.map((app) => (
                                    <tr
                                        key={app._id}
                                        className="border-t border-slate-200 hover:bg-slate-50"
                                    >
                                        <td className="p-4 font-semibold">
                                            {app.company}
                                        </td>

                                        <td className="p-4 text-slate-600">
                                            {app.role}
                                        </td>

                                        <td className="p-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[app.status] || "bg-slate-100 text-slate-600"}`}>
                                                {app.status}
                                            </span>
                                        </td>

                                        <td className="p-4">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleEdit(app)}
                                                    className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-2 rounded-lg"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(app._id)}
                                                    className="bg-red-50 text-red-600 hover:bg-red-100 px-3 py-2 rounded-lg"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {!loading && filteredApplications.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="p-8 text-center text-slate-500">
                                            No applications found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>

                        </table>
                    </div>
                </section>
            </main>
            
        </div>
    );
}

export default Dashboard;