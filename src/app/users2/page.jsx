import UserListPage from "@/coompoonents/UserList";
import { Suspense } from "react";

const getUsers = async () => {
    const res = await fetch('http://localhost:8000/users');
    return res.json();
}

const Users2Page2 = async () => {
    const userPromise = getUsers();
    return (
        <div>
            <h2>Users List: with suspense</h2>
            <Suspense fallback={<div>Loading...</div>}>
            <UserListPage userPromise={userPromise}></UserListPage>
            </Suspense>
        </div>
    );
};

export default Users2Page2;