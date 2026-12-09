"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import AdminDataTable, { Column } from "@/components/tables/AdminDataTable";
import { FiSearch } from "react-icons/fi";
import { HiOutlineTrash } from "react-icons/hi2";
import { BiEdit } from "react-icons/bi";
import toast from "react-hot-toast";
import ConfirmModal from "@/components/tables/ConfirmDialog";
import { useIsMobile } from "@/hooks/useIsMobile";
import BlocklistMobileCard from "@/adminpanel/BlocklistMobileCard";
import BlocklistStatusDropdown from "@/adminpanel/BlocklistStatusDropdown";
import Loader from "@/components/common/Loader";
import { TooltipWrapper } from "@/adminpanel/TooltipWrapper";
import {
  adminBlocklistService,
  BlocklistApiItem,
} from "@/api/admin/blocklist";

export default function AdminBlocklistPage() {
const router = useRouter();
const isMobile = useIsMobile();
const searchParams = useSearchParams();
const pathname = usePathname();

  /* ================= STATE ================= */
  const [data, setData] = useState<BlocklistApiItem[]>([]);
  const [loading, setLoading] = useState(false);
 const parsePageParam = (value: string | null) => {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 ? n : 1;
};

const parsePerPageParam = (value: string | null) => {
  const n = Number(value);
  return [10, 20, 25, 50, 100].includes(n) ? n : 10;
};

const [search, setSearch] = useState(searchParams.get("search") ?? "");
const [page, setPage] = useState(
  parsePageParam(searchParams.get("page"))
);
const [perPage, setPerPage] = useState(
  parsePerPageParam(searchParams.get("perPage"))
);
const [sortBy, setSortBy] = useState(
  searchParams.get("sortBy") ?? "id"
);
const [sortOrder, setSortOrder] = useState<"asc" | "desc">(
  searchParams.get("sortOrder") === "asc" ? "asc" : "desc"
);
  const [pagination, setPagination] = useState<any>(null);
  const [noDataMessage, setNoDataMessage] = useState<string | null>(null);

  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const buildQueryString = () => {
  const params = new URLSearchParams();

  if (search.trim()) params.set("search", search.trim());
  if (page > 1) params.set("page", String(page));
  if (perPage !== 10) params.set("perPage", String(perPage));
  if (sortBy !== "id") params.set("sortBy", sortBy);
  if (sortOrder !== "desc") params.set("sortOrder", sortOrder);

  return params.toString();
};

useEffect(() => {
  const query = buildQueryString();
  const currentQuery = searchParams.toString();

  if (query !== currentQuery) {
    const url = query
      ? `${pathname}?${query}`
      : pathname;

    router.replace(url);
  }
}, [
  search,
  page,
  perPage,
  sortBy,
  sortOrder,
  router,
  pathname,
  searchParams,
]);

  /* ================= FETCH DATA ================= */
  const fetchBlocklists = async () => {
    try {
      setLoading(true);

      const res = await adminBlocklistService.getBlocklists({
        search,
        page,
        per_page: perPage,
        sort_by: sortBy,
        sort_order: sortOrder,
      });

      if (!res?.data || res.data.length === 0) {
        setData([]);
        
        (res?.pagination ?? null);
        setNoDataMessage("No data found");
        return;
      }

      setData(res.data);
      setPagination(res.pagination);
      setNoDataMessage(null);
    } catch (error: any) {
      console.error("Error fetching blocklists:", error);
      setData([]);
      setPagination(null);
      setNoDataMessage("No data found");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlocklists();
  }, [search, page, perPage, sortBy, sortOrder]);

  /* ================= DELETE HANDLER ================= */
  const handleDelete = async (id: number) => {
    try {
      setDeleteLoading(true);
      const res = await adminBlocklistService.delete(id);

      if (res?.status !== false) {
        toast.success(res?.message || "Blocklist item deleted successfully");
        if (data.length === 1 && page > 1) {
          setPage((p) => p - 1);
        } else {
          fetchBlocklists();
        }
      } else {
        toast.error(res?.message || "Failed to delete blocklist item");
      }
    } catch (err: any) {
      toast.error(err?.message || "Failed to delete blocklist item");
    } finally {
      setDeleteLoading(false);
      setDeleteId(null);
    }
  };

  /* ================= SORT HANDLER ================= */
  const handleSort = (field: string) => {
    if (sortBy === field) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  /* ================= TABLE COLUMNS ================= */
  const columns: Column<BlocklistApiItem>[] = [
    {
      key: "no",
      header: "No",
      render: (_row: BlocklistApiItem, idx: number) => (
        <span className="font-semibold text-gray-700">
          {(page - 1) * perPage + idx + 1}
        </span>
      ),
      className: "w-[70px]",
    },
    {
      key: "type",
      header: "Type",
      sortable: true,
      onSort: () => handleSort("type"),
      render: (row) => (
        <span className="capitalize text-sm font-medium text-gray-800">
          {row.type}
        </span>
      ),
      className: "w-[120px]",
    },
    {
      key: "value",
      header: "Value",
      sortable: true,
      onSort: () => handleSort("value"),
      render: (row) => (
        <span className="font-medium text-gray-900 break-all">{row.value}</span>
      ),
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      onSort: () => handleSort("status"),
      render: (row) => (
        <BlocklistStatusDropdown item={row} onUpdated={fetchBlocklists} />
      ),
      className: "w-[130px]",
    },

    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <div className="flex items-center gap-3">
          <TooltipWrapper content="Edit Blocklist">
            <button
              onClick={() => router.push(`/admin/blocklist/add?id=${row.id}`)}
              className="text-[#EDB423] hover:text-[#d49f1b] transition-transform hover:scale-110 cursor-pointer flex items-center justify-center"
            >
              <BiEdit size={18} />
            </button>
          </TooltipWrapper>

          <TooltipWrapper content="Delete Blocklist">
            <button
              onClick={() => setDeleteId(row.id)}
              className="text-[#DD3623] hover:text-red-700 transition-transform hover:scale-110 cursor-pointer flex items-center justify-center"
            >
              <HiOutlineTrash size={18} />
            </button>
          </TooltipWrapper>
        </div>
      ),
      className: "w-[100px]",
    },
  ];

  return (
    <div className="space-y-5 bg-white border border-border rounded-[14px] p-3 sm:p-5">
      {/* TOP BAR */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        {/* SEARCH */}
        <div className="relative w-full sm:w-[260px]">
          <FiSearch
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-seclightgray"
          />
          <input
            type="text"
            placeholder="Search blocklist...."
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
            className="w-full py-[12px] pl-[44px] pr-4 text-sm border rounded-lg border-border focus:outline-none focus:border-primary"
          />
        </div>

        {/* ADD BUTTON */}
        <button
          onClick={() => router.push("/admin/blocklist/add")}
          className="gradient-btn px-5 py-[12px] text-sm text-white rounded-lg cursor-pointer transition-all duration-200 ease-in-out
            hover:brightness-110 hover:shadow-md active:brightness-90 active:scale-95 flex items-center gap-1.5"
        >
          <span>+ Add Blocklist</span>
        </button>
      </div>

      {/* MOBILE OR DESKTOP TABLE */}
      {isMobile ? (
        <div className="space-y-4">
          {loading && (
            <div className="flex justify-center items-center py-10">
              <Loader />
            </div>
          )}

          {!loading && data.length === 0 && (
            <p className="text-center text-sm text-gray-500 py-10">
              {noDataMessage || "No data found"}
            </p>
          )}

          {!loading &&
            data.map((item, index) => (
              <BlocklistMobileCard
                key={item.id}
                item={item}
                index={(page - 1) * perPage + index + 1}
                onEdit={() => router.push(`/admin/blocklist/add?id=${item.id}`)}
                onDelete={() => setDeleteId(item.id)}
                onUpdated={fetchBlocklists}
              />
            ))}
        </div>
      ) : (
        <AdminDataTable
          columns={columns}
          data={data}
          loading={loading}
          pagination={pagination}
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setPage(1);
            setPerPage(size);
          }}
          noDataMessage={noDataMessage}
        />
      )}

      {/* CONFIRM DELETE MODAL */}
      <ConfirmModal
        open={deleteId !== null}
        title="Delete Blocklist Item"
        description="Are you sure you want to delete this blocklist entry? This action cannot be undone."
        confirmText="Yes, Delete"
        loading={deleteLoading}
        onConfirm={() => deleteId !== null && handleDelete(deleteId)}
        onClose={() => setDeleteId(null)}
      />
    </div>
  );
}
