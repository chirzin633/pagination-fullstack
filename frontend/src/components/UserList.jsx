import axios from "axios";
import { useEffect, useState } from "react";
import ResponsivePagination from "react-responsive-pagination";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [pages, setPages] = useState(0);
  const [rows, setRows] = useState(0);
  const [searchInput, setSearchInput] = useState("");
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    if (searchInput === keyword) return;
    const handler = setTimeout(() => {
      setKeyword(searchInput);
      setPage(1);
    }, 500);

    return () => clearTimeout(handler);
  }, [searchInput, keyword]);

  useEffect(() => {
    getUsers();
  }, [page, keyword]);

  const getUsers = async () => {
    const response = await axios.get(`http://localhost:5000/users?search_query=${keyword}&page=${page - 1}&limit=${limit}`);

    setUsers(response.data.result);
    setPages(response.data.totalPage);
    setRows(response.data.totalRows);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setKeyword(searchInput);
    setPage(1);
  };

  return (
    <div className="h-screen flex flex-col">
      <div className="grow p-4 overflow-auto">
        <form className="flex gap-2 w-full mb-2" onSubmit={handleSearch}>
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Find something here..."
          />
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-sm hover:bg-blue-600 transition cursor-pointer">
            Search
          </button>
        </form>
        <table className="min-w-full border border-gray-300 rounded-lg shadow-sm">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="px-4 py-2 border-b font-semibold text-gray-700">ID</th>
              <th className="px-4 py-2 border-b font-semibold text-gray-700">Name</th>
              <th className="px-4 py-2 border-b font-semibold text-gray-700">Email</th>
              <th className="px-4 py-2 border-b font-semibold text-gray-700">Gender</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr className="hover:bg-gray-50" key={user.id}>
                <td className="px-3 py-2 border-b text-gray-600">{user.id}</td>
                <td className="px-3 py-2 border-b text-gray-600">{user.name}</td>
                <td className="px-3 py-2 border-b text-gray-600">{user.email}</td>
                <td className="px-3 py-2 border-b text-gray-600">{user.gender}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-6 flex flex-col md:flex-row justify-between items-center gap-4 border-t pt-4">
          <p className="text-sm text-gray-600">
            Showing <span className="font-semibold">{users.length}</span> of <span className="font-semibold">{rows}</span> results (Page <span className="font-semibold">{page}</span> of <span className="font-semibold">{pages}</span> )
          </p>

          <ResponsivePagination
            current={page}
            total={pages}
            onPageChange={(newPage) => setPage(newPage)}
            maxWidth={5}
            containerClassName="flex justify-center space-x-1"
            pageItemClassName="inline-flex items-center rounded-md border text-sm transition-colors"
            activeItemClassName="border-slate-800 bg-slate-800 text-white shadow-sm hover:bg-slate-700 hover:shadow-lg focus:bg-slate-700 focus:shadow-none dark:border-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600 dark:focus:bg-slate-600"
            inactiveItemClassName="border-slate-300 text-slate-600 shadow-sm hover:border-transparent hover:bg-slate-800 hover:text-white hover:shadow-lg dark:border-slate-600 dark:text-slate-400 dark:hover:bg-slate-700"
            disabledItemClassName="pointer-events-none border-slate-300 text-slate-600 opacity-50 shadow-none dark:border-slate-600 dark:text-slate-400"
            pageLinkClassName="px-3 py-2 focus:z-20"
          />
        </div>
      </div>
    </div>
  );
}
