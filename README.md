Critical Thinking Questions
<h2> 1. Why is it important to handle errors for each individual API call rather than just at the end of the promise chain?
<br>
<h4> I got a bit confused when the product 1 showed reviews and product 2 threw an error on the same run. It started clicking, when each request has its own .catch(). The console tells me which product has an issue. The dashboard shows the reviews it has and moves towards the sales report once it is reviewed and requests are finished. 
   <h2> 2. How does using custom error classes improve debugging and error identification?
   <br>

   <h4> While still confusing, as its a lot of info, which is understandable for a bootcamp; its starting to make sense the whys, once I broke the sales report on purpose. Commenting out "averagePrice" provided 'DataErrors' onto the terminal. Doing this the reports would come back letting me know there is a missing field. It taught me that having labels helps me identify why and how this line broke.

  <h2>  3. When might a retry mechanism be more effective than an immediate failure response?
  <h4>
  I dont know how to explain this properly, as I am still attempting to learn this myself and find ways to understand the errors and promises, and the reasonings of the whys and hows. I think my best thought would be attempting to see if the problem is temporary, running the dashboard again after a 'NetworkError' and provide the catalog to load again. If the sales report keeps coming back without the 'averagePrice', the best solution would be to check the data amd reprinting the command on the console log?






