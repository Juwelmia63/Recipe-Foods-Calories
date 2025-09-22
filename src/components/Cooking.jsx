

const Cooking = ({ cooks, handleCook }) => {
    // console.log(cooks);
    return (

        <div className='md:space-y-3 space-y-2 border p-5 rounded-xl'>
            <img className='w-[250px] h-[150px]' src={cooks.recipe_image} alt="" />
            <h3 className=' font-bold'>{cooks.recipe_name}</h3>
            <p className='text-[12px] font-medium text-[#666666] w-[250px]'>{cooks.short_description}</p>
            <hr />
            <h3 className='font-semibold'>Ingredients: {cooks.ingredients.length}</h3>
            <ul className='text-[#666666] text-sm list-disc ml-6'>
                <li>{cooks.ingredients[0]}</li>
                <li>{cooks.ingredients[1]}</li>
                <li>{cooks.ingredients[2]}</li>
                <li>{cooks.ingredients[3]}</li>
                <li>{cooks.ingredients[4]}</li>
                <li>{cooks.ingredients[5]}</li>
            </ul>
            <hr />
            <div className='flex justify-between'>
                <div className='flex gap-2 justify-center items-center text-sm'>
                    <img className='w-[20px] h-[20px]' src="./img/clock.png" alt="" />
                    <p><span>{cooks.preparing_time}</span> minutes</p>
                </div>
                <div className='flex gap-2 justify-center items-center text-sm'>
                    <img className='w-[20px] h-[20px]' src="./img/fire.png" alt="" />
                    <p><span>{cooks.calories}</span> calories</p>
                </div>
            </div>
            <button onClick={() => handleCook(cooks)} className='hover:transition-all hover:bg-green-700 md:px-5 px-3 md:py-2 py-1 rounded-full bg-green-400 font-bold text-sm'>Want to Cook</button>
        </div>

    )
}

export default Cooking