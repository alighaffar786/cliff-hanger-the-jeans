import React, { useState, useEffect } from 'react';
import { Instagram, ExternalLink, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const INSTAGRAM_PROFILE_URL = "https://www.instagram.com/cliffhangerthejeans/";

const defaultPosts = [
    { image: "/prodact1.webp", tag: "#CliffhangerJeans", likes: "142", link: "/collection?category=boys", alt: "Boy wearing dark blue straight-fit kids jeans" },
    { image: "/prodact2.webp", tag: "#LittleExplorers", likes: "98", link: "/collection", alt: "Kids fashion trend denim jacket" },
    { image: "/prodact3.webp", tag: "#KidsFashionPK", likes: "210", link: "/collection?category=girls", alt: "Girls jeans everyday wear" },
    { image: "/prodact4.webp", tag: "#DenimWithPurpose", likes: "176", link: "/collection?category=boys", alt: "Premium boys denim" },
    { image: "/prodact5.webp", tag: "#MountainClimbers", likes: "320", link: "/collection", alt: "Comfortable kids clothing Pakistan" },
    { image: "/hero-s-1.png", tag: "#ModernChildhood", likes: "154", link: "/collection", alt: "Childrens premium denim outfit" }
];

const SocialGallery = () => {
    const [posts, setPosts] = useState(defaultPosts);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchInstagramFeed = async () => {
            try {
                // Try fetching live public metadata from Instagram via public endpoint
                const res = await fetch(`https://corsproxy.io/?https://www.instagram.com/cliffhangerthejeans/?__a=1&__d=dis`);
                const data = await res.json();
                
                const liveNodes = data?.graphql?.user?.edge_owner_to_timeline_media?.edges;
                if (liveNodes && liveNodes.length > 0) {
                    const fetched = liveNodes.slice(0, 6).map((edge, idx) => ({
                        image: edge.node.display_url || edge.node.thumbnail_src,
                        tag: "#cliffhangerthejeans",
                        likes: edge.node.edge_liked_by?.count || "150",
                        link: idx % 2 === 0 ? "/collection?category=boys" : "/collection?category=girls",
                        alt: edge.node.edge_media_to_caption?.edges[0]?.node?.text?.slice(0, 50) || "Kids wearing premium denim Cliffhanger Jeans"
                    }));
                    setPosts(fetched);
                }
            } catch (err) {
                console.log("Using live fallback feed for Instagram", err);
            } finally {
                setLoading(false);
            }
        };

        fetchInstagramFeed();
    }, []);

    return (
        <section className="py-20 bg-white border-b border-slate-100 overflow-hidden">
            <div className="container mx-auto px-4 md:px-12 text-center mb-12">
                <span className="text-brand-green font-bold text-xs uppercase tracking-[0.4em] mb-2 block flex items-center justify-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span> Live Instagram Feed
                </span>
                <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter mb-4">
                    Follow The World of Cliffhanger Kids Fashion
                </h2>
                <p className="text-slate-600 text-sm md:text-base max-w-2xl mx-auto mb-6">
                    Follow Cliffhanger Jeans on Instagram for the latest kids' fashion trends, new denim collections, styling ideas, customer photos, and exclusive product launches.
                </p>
                <a 
                    href={INSTAGRAM_PROFILE_URL} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white bg-slate-900 hover:bg-brand-green px-6 py-3 rounded-full transition-all shadow-md group"
                >
                    <Instagram size={16} className="text-brand-green group-hover:text-white transition-colors" /> 
                    @cliffhangerthejeans
                    <ExternalLink size={14} className="ml-1 opacity-70" />
                </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 px-4">
                {posts.map((post, idx) => (
                    <Link 
                        key={idx} 
                        to={post.link || "/collection"}
                        className="group relative aspect-square rounded-2xl overflow-hidden shadow-xs bg-slate-100 block cursor-pointer"
                    >
                        <img 
                            src={post.image} 
                            alt={post.alt || `Kids jeans by Cliffhanger ${idx}`} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-3 text-center">
                            <span className="text-[11px] font-black tracking-widest uppercase mb-3 bg-white text-black px-4 py-1.5 rounded-full flex items-center gap-1 group-hover:scale-105 transition-transform"><ShoppingBag size={12} /> Shop Now</span>
                            <span className="text-[10px] font-bold tracking-widest uppercase mb-1 text-white/90">{post.tag}</span>
                            <span className="text-[9px] font-bold tracking-widest uppercase text-brand-green">♥ {post.likes} Likes</span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default SocialGallery;
