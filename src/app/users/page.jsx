

const UsersPage = async () => {
    const res = await fetch('http://localhost:8000/users');
    const users = await res.json();

    return (
        <div>
            {/* <h2>{users.length}</h2> */}
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-10">
                {
                    users.map((user) => 
                        <div className=" rounded-xl shadow-lg p-10 text-xl font-semibond" key={user.id}>
                            <h2>{user.name}</h2>
                            <h2>{user.email}</h2>
                        </div>
                    )
                }
            </div>
        </div>
    );
};

export default UsersPage;