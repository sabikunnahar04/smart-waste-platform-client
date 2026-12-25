
"use client";

import { useCallback, useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Users,
  UserPlus,
  Search,
  Pencil,
  UserCheck,
  UserX,
} from "lucide-react";

export default function OperatorsPage() {
  const [operators, setOperators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [editingId, setEditingId] = useState(null);

  const [editData, setEditData] = useState({
    name: "",
    phone: "",
  });

 
  const fetchOperators = useCallback(async () => {
    try {
      const result = await apiRequest("/admin/operators");

      const list = result.data || result.operators || [];

      setOperators(Array.isArray(list) ? list : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
  const timer = setTimeout(() => {
    fetchOperators();
  }, 0);

  return () => clearTimeout(timer);
}, [fetchOperators]);
  // Handle create form input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    try {
      const result = await apiRequest("/admin/operators", {
        method: "POST",
        body: JSON.stringify(formData),
      });

      setMessage(result.message || "Operator created successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        password: "",
      });

      await fetchOperators();
    } catch (err) {
      setError(err.message);
    }
  };


  const handleEdit = (operator) => {
    setEditingId(operator._id || operator.id);

    setEditData({
      name: operator.name || "",
      phone: operator.phone || "",
    });
  };

  
  const handleUpdate = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    try {
      const result = await apiRequest(
        `/admin/operators/${editingId}`,
        {
          method: "PATCH",
          body: JSON.stringify(editData),
        }
      );

      setMessage(result.message || "Operator updated successfully!");

      setEditingId(null);

      await fetchOperators();
    } catch (err) {
      setError(err.message);
    }
  };

 
  const handleStatusChange = async (operator) => {
    const id = operator._id || operator.id;

    setError("");
    setMessage("");

    try {
      const result = await apiRequest(
        `/admin/operators/${id}/status`,
        {
          method: "PATCH",
          body: JSON.stringify({
            isActive: !operator.isActive,
          }),
        }
      );

      setMessage(result.message || "Operator status updated!");

      await fetchOperators();
    } catch (err) {
      setError(err.message);
    }
  };

 
  const filteredOperators = operators.filter((operator) => {
    const searchText = search.toLowerCase();

    return (
      operator.name?.toLowerCase().includes(searchText) ||
      operator.email?.toLowerCase().includes(searchText) ||
      operator.phone?.toLowerCase().includes(searchText)
    );
  });

  
  const activeOperators = operators.filter(
    (operator) => operator.isActive
  ).length;

 
  const inactiveOperators = operators.length - activeOperators;

  return (
    <div className="space-y-6 p-4 md:p-8">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Operator Management
        </h1>

        <p className="text-muted-foreground">
          Create, manage and control your waste collection operators.
        </p>
      </div>

      {/* Success Message */}
      {message && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          {message}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Total Operators
            </CardTitle>

            <Users className="h-5 w-5 text-muted-foreground" />
          </CardHeader>

          <CardContent>
            <div className="text-2xl font-bold">
              {operators.length}
            </div>

            <p className="text-xs text-muted-foreground">
              All registered operators
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Active Operators
            </CardTitle>

            <UserCheck className="h-5 w-5 text-green-600" />
          </CardHeader>

          <CardContent>
            <div className="text-2xl font-bold">
              {activeOperators}
            </div>

            <p className="text-xs text-muted-foreground">
              Currently active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Inactive Operators
            </CardTitle>

            <UserX className="h-5 w-5 text-muted-foreground" />
          </CardHeader>

          <CardContent>
            <div className="text-2xl font-bold">
              {inactiveOperators}
            </div>

            <p className="text-xs text-muted-foreground">
              Currently inactive
            </p>
          </CardContent>
        </Card>

      </div>

      {/* Create Operator Form */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <UserPlus className="h-5 w-5" />

            <CardTitle>
              Create New Operator
            </CardTitle>
          </div>

          <CardDescription>
            Add a new operator to the waste collection team.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form
            onSubmit={handleSubmit}
            className="grid gap-4 md:grid-cols-2"
          >

            <div className="space-y-2">
              <Label htmlFor="name">
                Full Name
              </Label>

              <Input
                id="name"
                name="name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">
                Email Address
              </Label>

              <Input
                id="email"
                name="email"
                type="email"
                placeholder="operator@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">
                Phone Number
              </Label>

              <Input
                id="phone"
                name="phone"
                placeholder="01XXXXXXXXX"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">
                Temporary Password
              </Label>

              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Enter temporary password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="md:col-span-2">
              <Button
                type="submit"
                className="w-full md:w-auto"
              >
                <UserPlus className="mr-2 h-4 w-4" />
                Create Operator
              </Button>
            </div>

          </form>
        </CardContent>
      </Card>

      {/* Operator List */}
      <Card>
        <CardHeader>
          <CardTitle>
            Operator List
          </CardTitle>

          <CardDescription>
            View and manage all registered operators.
          </CardDescription>

          {/* Search */}
          <div className="relative pt-3">
            <Search className="absolute left-3 top-6 h-4 w-4 text-muted-foreground" />

            <Input
              className="pl-9"
              placeholder="Search by name, email or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </CardHeader>

        <CardContent>
          {loading ? (
            <p className="py-8 text-center text-muted-foreground">
              Loading operators...
            </p>
          ) : (
            <div className="overflow-x-auto">

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {filteredOperators.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={6}
                        className="py-8 text-center text-muted-foreground"
                      >
                        No operators found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredOperators.map((operator) => (
                      <TableRow
                        key={operator._id || operator.id}
                      >

                        <TableCell className="font-medium">
                          {operator.name}
                        </TableCell>

                        <TableCell>
                          {operator.email}
                        </TableCell>

                        <TableCell>
                          {operator.phone}
                        </TableCell>

                        <TableCell>
                          <Badge variant="secondary">
                            Operator
                          </Badge>
                        </TableCell>

                        <TableCell>
                          <Badge
                            variant={
                              operator.isActive
                                ? "default"
                                : "outline"
                            }
                          >
                            {operator.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </TableCell>

                        <TableCell>
                          <div className="flex justify-end gap-2">

                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEdit(operator)}
                            >
                              <Pencil className="mr-1 h-4 w-4" />
                              Edit
                            </Button>

                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleStatusChange(operator)}
                            >
                              {operator.isActive
                                ? "Deactivate"
                                : "Activate"}
                            </Button>

                          </div>
                        </TableCell>

                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>

            </div>
          )}
        </CardContent>
      </Card>

      {/* Edit Operator Dialog */}
      <Dialog
        open={!!editingId}
        onOpenChange={(open) => {
          if (!open) {
            setEditingId(null);
          }
        }}
      >
        <DialogContent>

          <DialogHeader>
            <DialogTitle>
              Edit Operator
            </DialogTitle>

            <DialogDescription>
              Update the operators name and phone number.
            </DialogDescription>
          </DialogHeader>

          <form
            onSubmit={handleUpdate}
            className="space-y-4"
          >

            <div className="space-y-2">
              <Label htmlFor="edit-name">
                Full Name
              </Label>

              <Input
                id="edit-name"
                value={editData.name}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    name: e.target.value,
                  })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-phone">
                Phone Number
              </Label>

              <Input
                id="edit-phone"
                value={editData.phone}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    phone: e.target.value,
                  })
                }
                required
              />
            </div>

            <div className="flex justify-end gap-2">

              <Button
                type="button"
                variant="outline"
                onClick={() => setEditingId(null)}
              >
                Cancel
              </Button>

              <Button type="submit">
                Save Changes
              </Button>

            </div>

          </form>

        </DialogContent>
      </Dialog>

    </div>
  );
}
