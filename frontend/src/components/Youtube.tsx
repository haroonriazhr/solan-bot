// import { useState } from "react";
// import ReactPlayer from "react-player";

// interface VideoPlayerProps {
//   videoId: string; // YouTube Video ID
// }

// const VideoPlayer = ({ videoId }: VideoPlayerProps) => {
//   const [playing, setPlaying] = useState(false); // Controls play/pause

//   // Function to toggle play/pause
//   const togglePlayback = () => {
//     setPlaying(!playing);
//   };

//   return (
//     <div className="video-player flex flex-col items-center justify-center">
//       <div className="video-container relative w-full h-0 pb-[56.25%] overflow-hidden rounded-lg shadow-lg">
//         <ReactPlayer
//           url={`https://www.youtube.com/watch?v=${videoId}`}
//           playing={playing} // Control play/pause based on the state
//           controls={true}
//           width="100%" // Full width
//           height="100%" // Full height
//           light={true} // Display YouTube thumbnail when not playing
//           playIcon={
//             <button
//               className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-lg"
//               onClick={togglePlayback}
//             >
//               <svg
//                 className="w-16 h-16 text-white"
//                 fill="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path d="M8 5v14l11-7z" />
//               </svg>
//             </button>
//           }
//         />
//       </div>

//       {/* Play/Pause Button (optional, can be removed if using playIcon) */}
//       <div className="controls mt-4 flex justify-center">
//         <button
//           className="play-pause-button px-6 py-2 bg-cyan-primary text-white rounded-full hover:bg-cyan-secondary transition-all duration-200"
//           onClick={togglePlayback}
//         >
//           {playing ? "Pause" : "Play"}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default VideoPlayer;