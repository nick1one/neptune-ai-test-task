# Neptune.ai test task

This application lets you load a CSV dataset, dynamically scroll through data, and visualize it as a line plot with error margins. It is built using React, TypeScript, Vite, uPlot, and Tailwind CSS.

## Overview

The application performs the following tasks:

- **Zipped or raw CSV File Upload:**  
Use the file input to load your dataset

- **Dynamic Data Scrolling:**  
  Specify a window size, scrolling step, and interval. Then start scrolling through the data by clicking the toggle button. When you reach the end of the dataset, the scrolling stops automatically.

- **Plot Visualization with Downsampling & Error Margin:**  
  The application down-samples the raw data by dividing it into buckets. For each bucket, it calculates:
    - The **minimum** value,
    - The **maximum** value, and
    - The **average** value.

  The average is used to draw the main line, while the minimum and maximum values are used to create a semi-transparent band (the “min–max band”) behind it. This band visually indicates the variability of the data in each segment, showing you the full range of values even after downsampling.

- **Statistics Display:**  
  The application calculates and displays key statistics such as minimum, maximum, average, variance, and current FPS.

## Installation & Running the Application

Follow these steps to install and run the application locally:

1. **Extract the Archive:**  
   Unzip the provided archive into a directory of your choice.

2. **Open a Terminal and Navigate to the Project Directory:**

   ```bash
   cd path/to/your/project-directory

3. **Install Dependencies:**
   Ensure you have Node.js and npm installed, then run:

   ```bash
   npm run dev
   npm run build

## How to Use

1. **Load a Dataset:**  
   Click the "Upload" button to select a CSV or zipped CSV file from your hard drive.  
   *Note:* The CSV file should contain data as pairs of x and y values.

2. **Set Parameters:**  
   Adjust the **Window Size**, **Step**, and **Interval (ms)** using the provided input fields.

3. **Start Scrolling:**  
   Click the toggle button labeled "Start" to begin scrolling through the dataset. The application will display a moving window of data and update the plot in real time. The button will change to "Stop" when scrolling is active. If you reach the end of the dataset, scrolling will stop automatically and the button will revert to "Start".

4. **View Plot and Statistics:**  
   The plot is rendered below the controls, showing the downsampled data. The error margin (min–max band) is displayed as a translucent shadow behind the average line. Key statistics (min, max, average, variance, FPS) are shown alongside the plot.

## Performance consideration and improvements

1. **Efficient File Parsing:**
- ***Streaming/Chunked Parsing:*** Use PapaParse’s worker mode or chunk mode to avoid blocking the main thread while parsing.
- ***Web Workers:*** Offload CSV parsing and heavy data processing to a Web Worker so the UI remains responsive.
2. **Optimized Downsampling:**
- Ensure your downsampling algorithm is efficient. Using typed arrays (like Float64Array) can help improve performance.
- Consider more advanced downsampling techniques if a simple bucket method doesn’t capture the data variability well.
3. **Memoization and Caching:**
- uPlot is designed for high performance, but always verify that the data you pass to it is as small as possible. Downsampling helps reduce the number of points rendered.
- If needed, use virtualization techniques so that only the visible portion of the dataset is processed and rendered.
4. **Batching Updates:**
- Batching state updates can help prevent re-render storms when scrolling through large datasets.
- If you’re updating the plot frequently (e.g., every 16ms), ensure that your state updates are optimized.

These optimizations will help keep the application responsive and maintain a high frame rate even with very large datasets.