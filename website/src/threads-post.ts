export type ThreadPost={id:string;author:string;handle:string;date:string;lang:string;text:string;seconds?:number;embedHeight?:number};

// Only a stored public post identity can become an embed address; never accept an arbitrary iframe URL.
export function threadsPostUrl(post:Pick<ThreadPost,'id'|'handle'>):string|null{
 if(!/^[A-Za-z0-9_-]{11}$/.test(post.id)||!/^[A-Za-z0-9_][A-Za-z0-9._]{0,29}$/.test(post.handle))return null;
 return `https://www.threads.com/@${post.handle}/post/${post.id}`;
}
export const threadsEmbedUrl=(post:Pick<ThreadPost,'id'|'handle'>)=>{const url=threadsPostUrl(post);return url?`${url}/embed`:null};
// The height supplied by Threads' own embed preview, when checked; leave room for its caption and player otherwise.
export function threadsFrameHeight({embedHeight}:Pick<ThreadPost,'embedHeight'>){
 return typeof embedHeight==='number'&&Number.isInteger(embedHeight)&&embedHeight>=400&&embedHeight<=1600?embedHeight:1000;
}
