function navbar(){
    return(
        <nav className="navbar">
         <h2 className="Logo">ShopEase</h2>   
         <input type="text"placeholder="Search For Product"></input>
         <div className="nav links">
             <a>Home</a>
             <a>Login</a>
             <a>Cart</a>
         </div>
        </nav>
    )
       
}
export default navbar;