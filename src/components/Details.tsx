const DetailsCard = (props:any) => {
    return (
        <div>
            <h1>This is detail component</h1>
            {props.children}
        </div>
    )
}

export default DetailsCard