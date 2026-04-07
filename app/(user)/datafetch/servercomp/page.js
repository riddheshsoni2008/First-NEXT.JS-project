const datafetchserver = async (props) => {
  const searchParams = await props.searchParams;
  const username = searchParams.name;
  const res = await fetch(`https://api.genderize.io/?name=${username}`);
  const data = await res.json();

  console.log(data);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 px-4">
      <div className="w-full max-w-sm bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 text-center transition-all duration-300 hover:scale-105">
        {/* Avatar */}
        <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-2xl font-bold shadow-lg">
          {data.name?.charAt(0).toUpperCase()}
        </div>

        {/* Name */}
        <h2 className="text-2xl font-bold text-white capitalize mb-1">
          {data.name}
        </h2>

        {/* Subtitle */}
        <p className="text-sm text-gray-300 mb-6">Gender Prediction Result</p>

        {/* Info Section */}
        <div className="space-y-3 text-sm">
          <div className="flex justify-between bg-white/5 rounded-lg px-4 py-2">
            <span className="text-gray-400">Gender</span>
            <span className="text-white font-medium capitalize">
              {data.gender}
            </span>
          </div>

          <div className="flex justify-between bg-white/5 rounded-lg px-4 py-2">
            <span className="text-gray-400">Probability</span>
            <span className="text-white font-medium">
              {(data.probability * 100).toFixed(0)}%
            </span>
          </div>

          <div className="flex justify-between bg-white/5 rounded-lg px-4 py-2">
            <span className="text-gray-400">Count</span>
            <span className="text-white font-medium">{data.count}</span>
          </div>
        </div>

        {/* Badge */}
        <div className="mt-6">
          <span
            className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide shadow-md
          ${
            data.gender === "male"
              ? "bg-blue-500/20 text-blue-400 border border-blue-400/30"
              : "bg-pink-500/20 text-pink-400 border border-pink-400/30"
          }`}
          >
            {data.gender?.toUpperCase()}
          </span>
        </div>
      </div>
    </div>
  );
};
export default datafetchserver;
